import React, { FC, useCallback, useState } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { Link, Link2Off } from 'lucide-react';
import { Dropdown, MenuProps, message } from '@antd';
import styles from './index.less';
import { EMAIL_LINK_TYPE, LinkFormValues, LinkModal } from './LinkModal';
import _ from 'lodash';
import { EmailCodeProps } from '../../index';
import { CommonBarProps } from '@/pages/email-code/components/EmailCode/MenuBar/type';

enum HYPER_LINKS_TYPE {
  // 插入链接
  INSERT = 'insert',
  // 编辑链接
  EDIT = 'edit',
  // 移除链接
  REMOVE = 'remove',
}

export type HyperlinksProps = CommonBarProps & {
  children?: React.ReactNode;
  allowDirectInsert?: boolean; // 是否允许直接插入链接（无需选中文本）
} & Pick<EmailCodeProps, 'paramConfigs'>;

export const Hyperlinks: FC<HyperlinksProps> = ({ children, allowDirectInsert = false, editor, editorState, paramConfigs = {} }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingLink, setEditingLink] = useState<LinkFormValues | undefined>(undefined);
  const { links = [] } = paramConfigs;

  /**
   * 构建文本链接的表单数据
   */
  const buildTextLinkData = () => {
    if (!editor) return null;

    const { from, to } = editor.state.selection;
    const selectedText = editor.state.doc.textBetween(from, to, '');

    return {
      formValues: {
        href: '',
        displayText: selectedText || '',
      },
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
      type: EMAIL_LINK_TYPE.IMAGE,
      nodeAttrs: imageAttrs,
    };
  };

  /**
   * 构建编辑链接的表单数据
   */
  const buildLinkFormData = useCallback(() => {
    if (!editor || !editorState.isLink) return null;

    // 获取当前链接的属性和显示文本
    const linkAttrs = editorState.linkAttributes;
    const { from, to } = editor.state.selection;
    const displayText = editor.state.doc.textBetween(from, to, '');

    const linkType = editorState.isImageSelected ? EMAIL_LINK_TYPE.IMAGE : EMAIL_LINK_TYPE.TEXT;

    const linkKey = linkAttrs?.key;

    const extraParams = _.find(links, { key: linkKey });

    return {
      formValues: extraParams,
      href: linkAttrs.href || '',
      displayText,
      type: linkType,
      key: linkKey,
      nodeAttrs: linkType === EMAIL_LINK_TYPE.IMAGE ? editorState.imageAttributes : undefined,
    };
  }, [links, editorState, editor]);

  /**
   * 构建直接插入链接的表单数据（无需选中文本）
   */
  const buildDirectInsertLinkData = () => {
    return {
      type: EMAIL_LINK_TYPE.TEXT,
    };
  };

  //构建插入button按钮
  const buildButtonLinkData = () => {
    if (!editor || !editorState.isButtonSelected) return null;

    // 获取当前选中按钮的属性
    const buttonAttrs = editorState.buttonAttributes;

    // 如果按钮已有链接，从按钮属性中获取 key
    const linkKey = buttonAttrs.key;
    const existingLinkData = linkKey ? _.find(links, { key: linkKey }) : null;

    return {
      type: EMAIL_LINK_TYPE.BUTTON,
      nodeAttrs: buttonAttrs, // 保存按钮结构属性
      href: buttonAttrs.href || '', // 如果按钮已有链接，回显
      formValues: existingLinkData || {}, // 回显已有的链接参数
      key: linkKey, // 添加 key 用于编辑时识别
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

    let editData = null;

    if (editorState.isButtonSelected && editorState.buttonAttributes?.href) {
      // 编辑按钮链接
      editData = buildButtonLinkData();
    } else {
      // 编辑文本/图片链接
      editData = buildLinkFormData();
    }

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

    if (editorState.isButtonSelected && editorState.buttonAttributes?.href) {
      // 移除按钮链接 - 移除 href 和 key 属性
      const buttonKey = editorState.buttonAttributes?.key;
      if (buttonKey) {
        paramConfigs?.onParamsChange?.(buttonKey, { key: buttonKey } as any, 'delete');
      }
      editor.chain().focus().updateAttributes('customButton', { href: null, key: null }).run();
      message.success('按钮链接已移除');
    } else {
      // 移除文本/图片链接
      editor.chain().focus().unsetLink().run();
      message.success('链接已移除');
    }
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
    const canInsert =
      (editorState.hasSelection || editorState.isImageSelected || editorState.isButtonSelected || allowDirectInsert) && !editorState.isLink;

    if (canInsert) {
      // 有选中内容、选中图片、选中按钮、或允许直接插入，且不在链接上，显示插入链接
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
      <LinkModal
        key={Date.now()}
        visible={modalVisible}
        onCancel={handleModalCancel}
        initialValues={editingLink}
        editor={editor}
        editorState={editorState}
        paramConfigs={paramConfigs}
      />
    </>
  );
};
