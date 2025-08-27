import { FC, useMemo } from 'react';
import { BubbleMenu } from '@tiptap/react/menus';
import { Editor } from '@tiptap/core';
import { Space, Divider } from '@antd';
import {
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  StrikethroughOutlined,
  DeleteOutlined,
  LinkOutlined,
  TableOutlined,
} from '@ant-design/icons';
import { Trash2, Edit } from 'lucide-react';

import { ToolbarButton } from '../MenuBar/ToolbarButton';
import { FontColorSelector } from '../MenuBar/FontColorSelector';
import { FontBackgroundSelector } from '../MenuBar/FontBackgroundSelector';
import { AlignmentMethodSelector } from '../MenuBar/AlignmentMethodSelector';
import { useEmailCodeContext } from '../emailCodeContext';
import styles from './index.less';

interface SmartBubbleMenuProps {
  editor: Editor;
}

// 文字格式化菜单
const TextFormattingMenu: FC<{ editor: Editor }> = ({ editor }) => {
  const { editorState } = useEmailCodeContext();

  return (
    <Space size={4}>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editorState.canBold}
        active={editorState.isBold}
        title="粗体"
        Icon={BoldOutlined}
      />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editorState.canItalic}
        active={editorState.isItalic}
        title="斜体"
        Icon={ItalicOutlined}
      />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        disabled={!editorState.canUnderline}
        active={editorState.isUnderline}
        title="下划线"
        Icon={UnderlineOutlined}
      />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        disabled={!editorState.canStrike}
        active={editorState.isStrike}
        title="删除线"
        Icon={StrikethroughOutlined}
      />
      <Divider type="vertical" />
      <FontColorSelector editor={editor} />
      <FontBackgroundSelector editor={editor} />
      <Divider type="vertical" />
      <AlignmentMethodSelector editor={editor} />
    </Space>
  );
};

// 图片菜单
const ImageMenu: FC<{ editor: Editor }> = ({ editor }) => {
  const handleDeleteImage = () => {
    editor.chain().focus().deleteSelection().run();
  };

  const handleEditImage = () => {
    // 触发图片编辑功能
    const { src } = editor.getAttributes('image');
    const newSrc = prompt('请输入新的图片地址:', src);
    if (newSrc !== null) {
      editor.chain().focus().updateAttributes('image', { src: newSrc }).run();
    }
  };

  return (
    <Space size={4}>
      <ToolbarButton onClick={handleEditImage} title="编辑图片" Icon={Edit} />
      <ToolbarButton onClick={handleDeleteImage} title="删除图片" Icon={Trash2} />
    </Space>
  );
};

// 链接菜单
const LinkMenu: FC<{ editor: Editor }> = ({ editor }) => {
  const handleEditLink = () => {
    const { href } = editor.getAttributes('link');
    const newHref = prompt('请输入链接地址:', href);
    if (newHref !== null) {
      if (newHref === '') {
        editor.chain().focus().unsetLink().run();
      } else {
        editor.chain().focus().updateAttributes('link', { href: newHref }).run();
      }
    }
  };

  const handleRemoveLink = () => {
    editor.chain().focus().unsetLink().run();
  };

  return (
    <Space size={4}>
      <ToolbarButton onClick={handleEditLink} title="编辑链接" Icon={Edit} />
      <ToolbarButton onClick={handleRemoveLink} title="移除链接" Icon={LinkOutlined} />
    </Space>
  );
};

// 表格菜单
const TableMenu: FC<{ editor: Editor }> = ({ editor }) => {
  const handleAddRowBefore = () => {
    editor.chain().focus().addRowBefore().run();
  };

  const handleAddRowAfter = () => {
    editor.chain().focus().addRowAfter().run();
  };

  const handleAddColumnBefore = () => {
    editor.chain().focus().addColumnBefore().run();
  };

  const handleAddColumnAfter = () => {
    editor.chain().focus().addColumnAfter().run();
  };

  const handleDeleteRow = () => {
    editor.chain().focus().deleteRow().run();
  };

  const handleDeleteColumn = () => {
    editor.chain().focus().deleteColumn().run();
  };

  const handleDeleteTable = () => {
    editor.chain().focus().deleteTable().run();
  };

  return (
    <Space size={4}>
      <ToolbarButton onClick={handleAddRowBefore} title="在上方插入行" Icon={TableOutlined} />
      <ToolbarButton onClick={handleAddRowAfter} title="在下方插入行" Icon={TableOutlined} />
      <ToolbarButton onClick={handleAddColumnBefore} title="在左侧插入列" Icon={TableOutlined} />
      <ToolbarButton onClick={handleAddColumnAfter} title="在右侧插入列" Icon={TableOutlined} />
      <Divider type="vertical" />
      <ToolbarButton onClick={handleDeleteRow} title="删除行" Icon={DeleteOutlined} />
      <ToolbarButton onClick={handleDeleteColumn} title="删除列" Icon={DeleteOutlined} />
      <ToolbarButton onClick={handleDeleteTable} title="删除表格" Icon={Trash2} />
    </Space>
  );
};

export const SmartBubbleMenu: FC<SmartBubbleMenuProps> = ({ editor }) => {
  const { editorState } = useEmailCodeContext();

  // 检测当前选中内容的类型
  const selectionType = useMemo(() => {
    if (!editor) return 'none';

    // 调试信息
    console.warn('BubbleMenu Debug:', {
      hasSelection: editorState.hasSelection,
      isTable: editorState.isTable,
      isImageSelected: editorState.isImageSelected,
      isLink: editorState.isLink,
      selection: editor.state.selection,
      selectionEmpty: editor.state.selection.empty,
    });

    // 检查是否选中了表格
    if (editorState.isTable) {
      console.warn('Detected: table');
      return 'table';
    }

    // 检查是否选中了图片
    if (editorState.isImageSelected) {
      console.warn('Detected: image');
      return 'image';
    }

    // 检查是否选中了链接
    if (editorState.isLink) {
      console.warn('Detected: link');
      return 'link';
    }

    // 检查是否有文字选中
    if (editorState.hasSelection) {
      console.warn('Detected: text');
      return 'text';
    }

    console.warn('Detected: none');
    return 'none';
  }, [editor, editorState]);

  // 根据选中类型渲染相应的菜单
  const renderMenuContent = () => {
    switch (selectionType) {
      case 'text':
        return <TextFormattingMenu editor={editor} />;
      case 'image':
        return <ImageMenu editor={editor} />;
      case 'link':
        return <LinkMenu editor={editor} />;
      case 'table':
        return <TableMenu editor={editor} />;
      default:
        return null;
    }
  };

  const menuContent = renderMenuContent();

  console.warn('BubbleMenu Render:', {
    selectionType,
    hasMenuContent: !!menuContent,
    editor: !!editor,
  });

  // 临时显示所有选择类型的菜单进行调试
  return (
    <BubbleMenu
      editor={editor}
      shouldShow={({ state }) => {
        console.warn('BubbleMenu shouldShow called:', {
          hasSelection: !state.selection.empty,
          from: state.selection.from,
          to: state.selection.to,
        });
        // 只要有选择就显示
        return !state.selection.empty;
      }}
      options={{
        autoPlacement: true,
        offset: 8,
      }}
    >
      <div className={styles.bubbleMenuWrapper}>{menuContent}</div>
    </BubbleMenu>
  );
};
