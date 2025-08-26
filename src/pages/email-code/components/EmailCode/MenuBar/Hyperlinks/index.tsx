import { FC, useState } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { Link, Link2Off } from 'lucide-react';
import { Dropdown, MenuProps, message } from '@antd';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';
import { LinkModal } from './LinkModal';

enum HYPER_LINKS_TYPE {
  // 插入链接
  INSERT = 'insert',
  // 编辑链接
  EDIT = 'edit',
  // 移除链接
  REMOVE = 'remove',
}

export const Hyperlinks: FC = () => {
  const { editor, editorState } = useEmailCodeContext();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingLink, setEditingLink] = useState<
    | {
        href?: string;
        target?: string;
        displayText?: string;
        url?: string;
        shortUrl?: string;
        enableTracking?: boolean;
      }
    | undefined
  >(undefined);

  const handleMenuClick = ({ key }: { key: string }) => {
    if (!editor) return;

    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;

    switch (key) {
      case HYPER_LINKS_TYPE.INSERT:
        if (!hasSelection) {
          return;
        }
        setEditingLink(undefined);
        setModalVisible(true);
        break;

      case HYPER_LINKS_TYPE.EDIT:
        if (!editorState.isLink) {
          return;
        }
        // 获取当前链接的属性和显示文本
        const linkAttrs = editorState.linkAttributes;
        const { from, to } = editor.state.selection;
        const displayText = editor.state.doc.textBetween(from, to, '');

        setEditingLink({
          href: linkAttrs.href || '',
          target: linkAttrs.target || '_blank',
          displayText: displayText,
          url: linkAttrs.url || '',
          shortUrl: linkAttrs.shortUrl || '',
          enableTracking: linkAttrs.enableTracking || false,
        });
        setModalVisible(true);
        break;

      case HYPER_LINKS_TYPE.REMOVE:
        if (!editorState.isLink) {
          message.warning('当前位置没有链接');
          return;
        }
        editor.chain().focus().unsetLink().run();
        message.success('链接已移除');
        break;
    }
  };

  const handleModalCancel = () => {
    setModalVisible(false);
    setEditingLink(undefined);
  };

  // 根据当前状态动态生成菜单项
  const getMenuItems = (): MenuProps['items'] => {
    const items: MenuProps['items'] = [];

    if (editorState.hasSelection && !editorState.isLink) {
      // 有选中内容且不在链接上，显示插入链接
      items.push({
        label: '插入超链接',
        key: HYPER_LINKS_TYPE.INSERT,
      });
    }

    if (editorState.isLink) {
      // 当前在链接上，显示编辑和移除选项
      items.push(
        {
          label: '编辑超链接',
          key: HYPER_LINKS_TYPE.EDIT,
        },
        {
          label: '移除超链接',
          key: HYPER_LINKS_TYPE.REMOVE,
          danger: true,
        },
      );
    }

    if (items.length === 0) {
      items.push({
        label: '请先选择文字或图片',
        key: 'disabled',
        disabled: true,
      });
    }

    return items;
  };

  return (
    <>
      <Dropdown
        menu={{
          items: getMenuItems(),
          onClick: handleMenuClick,
        }}
        placement="bottom"
        trigger={['click']}
      >
        <ToolbarButton
          title={editorState.isLink ? '编辑超链接' : '插入超链接'}
          Icon={editorState.isLink ? Link2Off : Link}
          active={editorState.isLink}
          className={styles.triangle}
        />
      </Dropdown>
      <LinkModal key={editingLink?.href} visible={modalVisible} onCancel={handleModalCancel} initialValues={editingLink} />
    </>
  );
};
