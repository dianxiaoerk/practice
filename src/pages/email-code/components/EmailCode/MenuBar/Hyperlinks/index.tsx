import React, { FC, useState } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { Link, Link2Off } from 'lucide-react';
import { Dropdown, MenuProps, message } from '@antd';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';
import { EMAIL_LINK_TYPE, LinkFormValues, LinkModal } from './LinkModal';

enum HYPER_LINKS_TYPE {
  // 插入链接
  INSERT = 'insert',
  // 编辑链接
  EDIT = 'edit',
  // 移除链接
  REMOVE = 'remove',
}

export interface HyperlinksProps {
  children?: React.ReactNode;
  allowDirectInsert?: boolean; // 是否允许直接插入链接（无需选中文本）
}

export const Hyperlinks: FC<HyperlinksProps> = ({ children, allowDirectInsert = false }) => {
  const { editor, editorState } = useEmailCodeContext();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingLink, setEditingLink] = useState<(LinkFormValues & { target?: string }) | undefined>(undefined);

  /**
   * 构建文本链接的表单数据
   */
  const buildTextLinkData = () => {
    if (!editor) return null;

    const { from, to } = editor.state.selection;
    const selectedText = editor.state.doc.textBetween(from, to, '');

    return {
      href: '',
      target: '_blank',
      displayText: selectedText || '',
      url: '',
      shortUrl: '',
      enableTracking: false,
      type: EMAIL_LINK_TYPE.TEXT,
    };
  };

  /**
   * 构建图片链接的表单数据
   */
  const buildImageLinkData = () => {
    if (!editor || !editorState.isImageSelected) return null;

    const imageAttrs = editorState.imageAttributes;

    return {
      href: '',
      target: '_blank',
      url: '',
      shortUrl: '',
      enableTracking: false,
      type: EMAIL_LINK_TYPE.IMAGE,
      imgSrc: imageAttrs.src || '', // 图片的源URL
    };
  };

  /**
   * 构建编辑链接的表单数据
   */
  const buildLinkFormData = () => {
    if (!editor || !editorState.isLink) return null;

    // 获取当前链接的属性和显示文本
    const linkAttrs = editorState.linkAttributes;
    const { from, to } = editor.state.selection;
    const displayText = editor.state.doc.textBetween(from, to, '');

    const linkType = editorState.isImageSelected ? EMAIL_LINK_TYPE.IMAGE : EMAIL_LINK_TYPE.TEXT;
    const editData: LinkFormValues & { target?: string } = {
      href: linkAttrs.href || '',
      target: linkAttrs.target || '_blank',
      displayText: displayText,
      url: linkAttrs.url || '',
      shortUrl: linkAttrs.shortUrl || '',
      enableTracking: linkAttrs.enableTracking || false,
      type: linkType,
    };

    // 如果是图片类型，添加图片源
    if (linkType === EMAIL_LINK_TYPE.IMAGE) {
      const imageAttrs = editorState.imageAttributes;
      editData.imgSrc = imageAttrs.src || '';
    }

    return editData;
  };

  /**
   * 构建直接插入链接的表单数据（无需选中文本）
   */
  const buildDirectInsertLinkData = () => {
    return {
      href: '',
      target: '_blank',
      displayText: '', // 让用户在弹窗中输入显示文本
      url: '',
      shortUrl: '',
      enableTracking: false,
      type: EMAIL_LINK_TYPE.TEXT,
    };
  };

  //构建插入button按钮
  const buildButtonLinkData = () => {
    return {
      href: '',
      target: '_blank',
      displayText: '', // 让用户在弹窗中输入显示文本
      url: '',
      shortUrl: '',
      enableTracking: false,
      type: EMAIL_LINK_TYPE.TEXT,
    };
  };

  /**
   * 处理插入链接操作
   */
  const handleInsertLink = () => {
    if (!editor) return;

    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;

    // 如果不允许直接插入且没有选中内容，则返回
    if (!allowDirectInsert && !hasSelection && !editorState.isImageSelected) {
      return;
    }

    let linkData: LinkFormValues | null = null;

    switch (true) {
      case editorState?.isButtonCompletelySelected:
        //选中按钮
        linkData = buildButtonLinkData();
        break;
      case editorState.isImageSelected:
        // 如果选中的是图片，获取图片的URL作为初始值
        linkData = buildImageLinkData();
        break;
      case hasSelection:
        // 如果选中的是文本
        linkData = buildTextLinkData();
        break;
      case allowDirectInsert:
        // 如果允许直接插入且没有选中内容
        linkData = buildDirectInsertLinkData();
        break;
    }

    if (linkData) {
      setEditingLink(linkData);
      setModalVisible(true);
    }
  };

  /**
   * 处理编辑链接操作
   */
  const handleEditLink = () => {
    if (!editorState.isLink) {
      return;
    }

    const editData = buildLinkFormData();
    if (editData) {
      setEditingLink(editData);
      setModalVisible(true);
    }
  };

  /**
   * 处理移除链接操作
   */
  const handleRemoveLink = () => {
    if (!editorState.isLink) {
      message.warning('当前位置没有链接');
      return;
    }
    editor.chain().focus().unsetLink().run();
    message.success('链接已移除');
  };

  const handleMenuClick = ({ key }: { key: string }) => {
    if (!editor) return;

    switch (key) {
      case HYPER_LINKS_TYPE.INSERT:
        handleInsertLink();
        break;

      case HYPER_LINKS_TYPE.EDIT:
        handleEditLink();
        break;

      case HYPER_LINKS_TYPE.REMOVE:
        handleRemoveLink();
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

    // 检查是否可以插入链接
    const canInsert = (editorState.hasSelection || editorState.isImageSelected || allowDirectInsert) && !editorState.isLink;

    if (canInsert) {
      // 有选中内容、选中图片、或允许直接插入，且不在链接上，显示插入链接
      const insertLabel = allowDirectInsert && !editorState.hasSelection && !editorState.isImageSelected ? '插入文本链接' : '插入超链接';

      items.push({
        label: insertLabel,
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
      const disabledLabel = allowDirectInsert ? '当前位置无法操作链接' : '请先选择文字或图片';

      items.push({
        label: disabledLabel,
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
        {children ? (
          children
        ) : (
          <ToolbarButton
            title={editorState.isLink ? '编辑超链接' : '插入超链接'}
            Icon={editorState.isLink ? Link2Off : Link}
            active={editorState.isLink}
            className={styles.triangle}
          />
        )}
      </Dropdown>
      <LinkModal key={editingLink?.href} visible={modalVisible} onCancel={handleModalCancel} initialValues={editingLink} />
    </>
  );
};
