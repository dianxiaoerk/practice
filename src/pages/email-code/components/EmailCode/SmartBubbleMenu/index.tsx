import { FC, useMemo } from 'react';
import { BubbleMenu } from '@tiptap/react/menus';
import { Editor } from '@tiptap/core';
import { Space, Divider } from '@antd';
import { DeleteOutlined, TableOutlined } from '@ant-design/icons';
import { Trash2, Edit } from 'lucide-react';

import { ToolbarButton } from '../MenuBar/ToolbarButton';
import { FontColorSelector } from '../MenuBar/FontColorSelector';
import { FontBackgroundSelector } from '../MenuBar/FontBackgroundSelector';
import styles from './index.less';
import { FontFamilySelector } from '../MenuBar/FontFamilySelector';
import { FontSizeSelector } from '../MenuBar/FontSizeSelector';
import { Bold } from '../MenuBar/BasicControl/Bold';
import { Italic } from '../MenuBar/BasicControl/Italic';
import { Underline } from '../MenuBar/BasicControl/Underline';
import { Strikethrough } from '../MenuBar/BasicControl/Strikethrough';
import { useEmailCodeContext } from '../emailCodeContext';
import { Hyperlinks } from '@/pages/email-code/components/EmailCode/MenuBar/Hyperlinks';

interface SmartBubbleMenuProps {
  editor: Editor;
}

// 文字格式化菜单
const TextFormattingMenu: FC<SmartBubbleMenuProps> = ({ editor }) => {
  return (
    <Space size={4}>
      {/* 字体格式 */}
      <FontFamilySelector editor={editor} />
      {/* 字体大小 */}
      <FontSizeSelector editor={editor} />
      {/* 加粗 */}
      <Bold />
      {/* 斜体 */}
      <Italic />
      {/* 下划线 */}
      <Underline />
      {/* 删除线 */}
      <Strikethrough />
      <Divider type="vertical" />
      {/* 字体颜色 */}
      <FontColorSelector editor={editor} />
      {/* 字体背景颜色 */}
      <FontBackgroundSelector editor={editor} />
      <Divider type="vertical" />
      {/*链接*/}
      <Hyperlinks />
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

export const SmartBubbleMenu: FC = () => {
  const { editor, editorState } = useEmailCodeContext();

  // 检查选中文本是否在第一行
  const isSelectionInFirstLine = useMemo(() => {
    if (!editor) return false;

    const { selection } = editor.state;
    const { from } = selection;

    // 获取文档开始位置到选中位置的文本
    const textBeforeSelection = editor.state.doc.textBetween(0, from, '\n');

    // 如果没有换行符，说明选中内容在第一行
    return !textBeforeSelection.includes('\n');
  }, [editor, editorState]);

  // 检测当前选中内容的类型
  const selectionType = useMemo(() => {
    if (!editor) return 'none';

    // 检查是否选中了表格
    if (editorState.isTable) {
      return 'table';
    }

    // 检查是否选中了图片
    if (editorState.isImageSelected) {
      return 'image';
    }

    // 检查是否选中了链接
    if (editorState.isLink) {
      return 'link';
    }

    // 检查是否有文字选中
    if (editorState.hasSelection) {
      return 'text';
    }

    return 'none';
  }, [editor, editorState]);

  // 根据选中类型渲染相应的菜单
  const renderMenuContent = () => {
    switch (selectionType) {
      case 'text':
      case 'link':
        return <TextFormattingMenu editor={editor} />;
      case 'image':
        return <ImageMenu editor={editor} />;
      case 'table':
        return <TableMenu editor={editor} />;
      default:
        return null;
    }
  };

  const menuContent = renderMenuContent();

  // 临时显示所有选择类型的菜单进行调试
  return (
    <BubbleMenu
      editor={editor}
      shouldShow={({ state }) => {
        // 只要有选择就显示
        return !state.selection.empty;
      }}
      options={{
        // 如果在第一行，固定在下方显示；否则开启自动定位
        placement: isSelectionInFirstLine ? 'bottom' : undefined,
        autoPlacement: !isSelectionInFirstLine,
      }}
      updateDelay={100}
    >
      <div className={styles.bubbleMenuWrapper}>{menuContent}</div>
    </BubbleMenu>
  );
};
