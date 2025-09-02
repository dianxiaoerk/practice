import { FC, useMemo } from 'react';
import { BubbleMenu } from '@tiptap/react/menus';
import { Space, Divider } from '@antd';
import { DeleteOutlined, ZoomInOutlined, ZoomOutOutlined } from '@ant-design/icons';
import { Trash2, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Plus, Grid3x3, Combine } from 'lucide-react';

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
import { Hyperlinks } from '../MenuBar/Hyperlinks';
import { CommonBarProps } from '@/pages/email-code/components/EmailCode/MenuBar/type';
import { EmailCodeProps } from '@/pages/email-code/components/EmailCode';

type SmartBubbleMenuProps = CommonBarProps & Pick<EmailCodeProps, 'paramConfigs'>;

// 文字格式化菜单
const TextFormattingMenu: FC<SmartBubbleMenuProps & { isButtonSelected?: boolean }> = ({
  editor,
  editorState,
  isButtonSelected = false,
  paramConfigs,
}) => {
  return (
    <Space size={4}>
      {/* 字体格式 */}
      <FontFamilySelector editor={editor} editorState={editorState} />
      {/* 字体大小 */}
      <FontSizeSelector editor={editor} editorState={editorState} />
      {/* 加粗 */}
      <Bold editor={editor} editorState={editorState} />
      {/* 斜体 */}
      <Italic editor={editor} editorState={editorState} />
      {/* 下划线 */}
      <Underline editor={editor} editorState={editorState} />
      {/* 删除线 */}
      <Strikethrough editor={editor} editorState={editorState} />
      <Divider type="vertical" />
      {/* 字体颜色 */}
      <FontColorSelector editor={editor} editorState={editorState} />
      {/* 字体背景颜色 */}
      {!isButtonSelected && <FontBackgroundSelector editor={editor} editorState={editorState} />}
      <Divider type="vertical" />
      {/*链接*/}
      <Hyperlinks editor={editor} editorState={editorState} paramConfigs={paramConfigs} />
    </Space>
  );
};

// 图片菜单
const ImageMenu: FC<SmartBubbleMenuProps> = ({ editor, editorState, paramConfigs }) => {
  const imageAttributes = editor.getAttributes('image');
  const { src, width: currentWidth, height: currentHeight } = imageAttributes;

  // 获取图片的实际显示尺寸
  const getCurrentDimensions = () => {
    // 如果已设置宽度，使用设置的宽度
    if (currentWidth) {
      const width = parseInt(currentWidth.toString());
      const height = currentHeight ? parseInt(currentHeight.toString()) : null;
      return { width, height };
    }

    // 如果没有设置宽度，尝试从编辑器中找到当前选中的图片元素
    try {
      const imgElement = editor.view.dom.querySelector('img[src="' + src + '"]');
      if (imgElement instanceof HTMLImageElement) {
        // 使用实际显示的尺寸，优先使用offsetWidth（实际显示尺寸）
        const width = imgElement.offsetWidth || imgElement.clientWidth || imgElement.naturalWidth || 200;
        const height = imgElement.offsetHeight || imgElement.clientHeight || imgElement.naturalHeight || null;
        return { width: Math.round(width), height: height ? Math.round(height) : null };
      }
    } catch (error) {
      console.warn('无法获取图片尺寸，使用默认值:', error);
    }

    // 兜底方案：使用默认值
    return { width: 200, height: null };
  };

  // 保持视图位置的辅助函数
  const preserveViewPosition = (callback: () => void) => {
    // 记录当前滚动位置
    const editorDom = editor.view.dom;
    const scrollContainer = editorDom.closest('.ant-modal-body') || editorDom.closest('[data-scroll-container]') || editorDom.parentElement || window;

    let scrollTop = 0;
    let scrollLeft = 0;

    if (scrollContainer === window) {
      scrollTop = window.scrollY;
      scrollLeft = window.scrollX;
    } else if (scrollContainer instanceof Element) {
      scrollTop = scrollContainer.scrollTop;
      scrollLeft = scrollContainer.scrollLeft;
    }

    // 执行回调操作
    callback();

    // 使用 requestAnimationFrame 确保 DOM 更新完成后再恢复位置
    requestAnimationFrame(() => {
      if (scrollContainer === window) {
        window.scrollTo(scrollLeft, scrollTop);
      } else if (scrollContainer instanceof Element) {
        scrollContainer.scrollTop = scrollTop;
        scrollContainer.scrollLeft = scrollLeft;
      }
    });
  };

  const handleZoomIn = () => {
    preserveViewPosition(() => {
      const { width, height } = getCurrentDimensions();
      const newWidth = Math.min(width * 1.2, 800); // 最大800px
      const newHeight = height ? height * 1.2 : null;

      const attributes: any = { width: Math.round(newWidth) };
      if (newHeight) {
        attributes.height = Math.round(newHeight);
      }

      editor.chain().focus().updateAttributes('image', attributes).run();
    });
  };

  const handleZoomOut = () => {
    preserveViewPosition(() => {
      const { width, height } = getCurrentDimensions();
      const newWidth = Math.max(width * 0.8, 50); // 最小50px
      const newHeight = height ? height * 0.8 : null;

      const attributes: any = { width: Math.round(newWidth) };
      if (newHeight) {
        attributes.height = Math.round(newHeight);
      }

      editor.chain().focus().updateAttributes('image', attributes).run();
    });
  };

  const handleResetSize = () => {
    preserveViewPosition(() => {
      // 重置为原始大小，移除width和height属性
      editor.chain().focus().updateAttributes('image', { width: null, height: null }).run();
    });
  };

  const handleDeleteImage = () => {
    editor.chain().focus().deleteSelection().run();
  };

  return (
    <Space size={4}>
      <ToolbarButton onClick={handleZoomIn} title="放大图片" Icon={ZoomInOutlined} />
      <ToolbarButton onClick={handleZoomOut} title="缩小图片" Icon={ZoomOutOutlined} />
      <ToolbarButton onClick={handleResetSize} title="重置大小" Icon={() => <span>1:1</span>} />
      <Divider type="vertical" />
      <ToolbarButton onClick={handleDeleteImage} title="删除图片" Icon={Trash2} />
      <Divider type="vertical" />
      <Hyperlinks editor={editor} editorState={editorState} paramConfigs={paramConfigs} />
    </Space>
  );
};

// 按钮菜单
const ButtonMenu: FC<SmartBubbleMenuProps> = ({ editor, editorState, paramConfigs }) => {
  return <TextFormattingMenu editor={editor} editorState={editorState} isButtonSelected={true} paramConfigs={paramConfigs} />;
};

// 表格菜单
const TableMenu: FC<CommonBarProps> = ({ editor }) => {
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

  const handleMergeCells = () => {
    editor.chain().focus().mergeCells().run();
  };

  const handleSplitCell = () => {
    editor.chain().focus().splitCell().run();
  };

  const handleDeleteTable = () => {
    editor.chain().focus().deleteTable().run();
  };

  // 创建组合图标组件
  const RowUpIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <ArrowUp size={8} style={{ position: 'absolute', right: -2, top: -2 }} />
    </div>
  );

  const RowDownIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <ArrowDown size={8} style={{ position: 'absolute', right: -2, bottom: -2 }} />
    </div>
  );

  const ColumnLeftIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <ArrowLeft size={8} style={{ position: 'absolute', left: -2, top: -2 }} />
    </div>
  );

  const ColumnRightIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <ArrowRight size={8} style={{ position: 'absolute', right: -2, top: -2 }} />
    </div>
  );

  const DeleteRowIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <div style={{ position: 'absolute', right: -3, top: 1, backgroundColor: '#fff', borderRadius: '50%' }}>
        <DeleteOutlined style={{ fontSize: '8px', color: '#ff4d4f' }} />
      </div>
    </div>
  );

  const DeleteColumnIcon = () => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Grid3x3 size={12} />
      <div style={{ position: 'absolute', right: -3, bottom: 1, backgroundColor: '#fff', borderRadius: '50%' }}>
        <DeleteOutlined style={{ fontSize: '8px', color: '#ff4d4f' }} />
      </div>
    </div>
  );

  return (
    <Space size={4}>
      {/* 插入行操作 */}
      <ToolbarButton onClick={handleAddRowBefore} title="在上方插入行" Icon={RowUpIcon} />
      <ToolbarButton onClick={handleAddRowAfter} title="在下方插入行" Icon={RowDownIcon} />

      <Divider type="vertical" />

      {/* 插入列操作 */}
      <ToolbarButton onClick={handleAddColumnBefore} title="在左侧插入列" Icon={ColumnLeftIcon} />
      <ToolbarButton onClick={handleAddColumnAfter} title="在右侧插入列" Icon={ColumnRightIcon} />

      <Divider type="vertical" />

      {/* 删除行列操作 */}
      <ToolbarButton onClick={handleDeleteRow} title="删除整行" Icon={DeleteRowIcon} />
      <ToolbarButton onClick={handleDeleteColumn} title="删除整列" Icon={DeleteColumnIcon} />

      <Divider type="vertical" />

      {/* 合并单元格 */}
      <ToolbarButton onClick={handleMergeCells} title="合并单元格" Icon={Combine} />
      <ToolbarButton onClick={handleSplitCell} title="拆分单元格" Icon={() => <Plus size={14} style={{ transform: 'rotate(45deg)' }} />} />

      <Divider type="vertical" />

      {/* 删除整个表格 */}
      <ToolbarButton onClick={handleDeleteTable} title="删除整个表格" Icon={Trash2} />
    </Space>
  );
};

export const SmartBubbleMenu: FC<SmartBubbleMenuProps> = ({ editor, editorState, paramConfigs }) => {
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

    // 检查是否选中了按钮
    if (editorState.isButtonSelected) {
      return 'button';
    }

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
        return <TextFormattingMenu editor={editor} editorState={editorState} paramConfigs={paramConfigs} />;
      case 'image':
        return <ImageMenu editor={editor} editorState={editorState} paramConfigs={paramConfigs} />;
      case 'button':
        return <ButtonMenu editor={editor} editorState={editorState} paramConfigs={paramConfigs} />;
      case 'table':
        return <TableMenu editor={editor} editorState={editorState} />;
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
