import { useEditorState, type Editor } from '@tiptap/react';
import { FC, useState, useCallback, useEffect, useRef } from 'react';

import { ToolbarButton } from './ToolbarButton';
import styles from './index.less';
import { Space, Divider, ColorPicker, Dropdown, type ColorPickerProps } from '@antd';

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Code,
  FileText,
  Undo,
  Redo,
  Minus,
  RotateCcw,
  Type,
  Highlighter,
  Eraser,
  Paintbrush,
} from 'lucide-react';

type MenuBarProps = {
  editor: Editor;
};

// 预设颜色（基于项目变量色板）
const PRESET_COLORS = [
  '#000000',
  '#666666',
  '#999999',
  '#cccccc',
  '#ffffff',
  '#f53f3f',
  '#ff7d00',
  '#ffb800',
  '#24b488',
  '#3880ff',
  '#a486fb',
  '#ff0f00',
  '#ff7a00',
  '#ffdf8c',
  '#2dcca6',
];

export const MenuBar: FC<MenuBarProps> = ({ editor }) => {
  // Read the current editor's state, and re-render the component when it changes
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive('bold') ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive('italic') ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isUnderline: ctx.editor.isActive('underline') ?? false,
        canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
        isStrike: ctx.editor.isActive('strike') ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isCode: ctx.editor.isActive('code') ?? false,
        canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        isParagraph: ctx.editor.isActive('paragraph') ?? false,
        isHeading1: ctx.editor.isActive('heading', { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive('heading', { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive('heading', { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive('heading', { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive('heading', { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive('heading', { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive('bulletList') ?? false,
        isOrderedList: ctx.editor.isActive('orderedList') ?? false,
        isCodeBlock: ctx.editor.isActive('codeBlock') ?? false,
        isBlockquote: ctx.editor.isActive('blockquote') ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
        textColor: ctx.editor.getAttributes('textStyle').color || '#000000',
        highlightColor: ctx.editor.getAttributes('highlight').color || null,
      };
    },
  });

  // 格式刷状态管理
  const [formatBrushActive, setFormatBrushActive] = useState(false);
  const [copiedFormat, setCopiedFormat] = useState<any>(null);

  // 应用格式
  const applyFormat = useCallback(
    (format: any) => {
      if (!format) return;

      let chain = editor.chain().focus();

      // 应用文字样式
      if (format.textStyle.color) {
        chain = chain.setColor(format.textStyle.color);
      }

      // 应用背景色
      if (format.highlight.color) {
        chain = chain.setHighlight({ color: format.highlight.color });
      }

      // 应用标记
      format.marks.forEach((mark: any) => {
        switch (mark.type) {
          case 'bold':
            chain = chain.setBold();
            break;
          case 'italic':
            chain = chain.setItalic();
            break;
          case 'underline':
            chain = chain.setUnderline();
            break;
          case 'strike':
            chain = chain.setStrike();
            break;
          case 'code':
            chain = chain.setCode();
            break;
        }
      });

      chain.run();
    },
    [editor],
  );

  // 格式刷切换 - 只负责复制格式和激活
  const toggleFormatBrush = useCallback(() => {
    // if (!formatBrushActive) {
    //   // 复制当前格式并激活格式刷
    //   const format = copyFormat();
    //   if (format) {
    //     setCopiedFormat(format);
    //     setFormatBrushActive(true);
    //   }
    // } else {
    //   // 取消格式刷
    //   setFormatBrushActive(false);
    //   setCopiedFormat(null);
    // }
  }, [formatBrushActive]);

  // 监听选择变化，格式刷激活时自动应用格式
  const previousSelectionRef = useRef<string>('');

  useEffect(() => {
    if (formatBrushActive && copiedFormat && editor) {
      const { from, to } = editor.state.selection;
      const currentSelection = `${from}-${to}`;

      // 检查是否是新的选择且选中了文本
      if (from !== to && currentSelection !== previousSelectionRef.current) {
        // 应用格式并取消格式刷
        applyFormat(copiedFormat);
        setFormatBrushActive(false);
        setCopiedFormat(null);
      }

      previousSelectionRef.current = currentSelection;
    }
  }, [editorState, formatBrushActive, copiedFormat, applyFormat, editor]);

  // 文字颜色按钮
  const TextColorButton = () => {
    const handleColorChange: ColorPickerProps['onChange'] = (color) => {
      editor.chain().focus().setColor(color.toHexString()).run();
    };

    const colorDropdown = (
      <div style={{ padding: '8px' }}>
        <ColorPicker value={editorState.textColor} onChange={handleColorChange} presets={[{ label: '预设颜色', colors: PRESET_COLORS }]} showText />
        <div style={{ marginTop: '8px' }}>
          <button
            onClick={() => editor.chain().focus().unsetColor().run()}
            style={{ padding: '4px 8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            清除颜色
          </button>
        </div>
      </div>
    );

    return (
      <Dropdown overlay={colorDropdown} trigger={['click']}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Type size={16} />
          <div
            style={{
              position: 'absolute',
              bottom: '0px',
              left: '2px',
              right: '2px',
              height: '2px',
              backgroundColor: editorState.textColor,
              borderRadius: '1px',
            }}
          />
        </div>
      </Dropdown>
    );
  };

  // 背景颜色按钮
  const HighlightColorButton = () => {
    const handleHighlightChange: ColorPickerProps['onChange'] = (color) => {
      editor.chain().focus().setHighlight({ color: color.toHexString() }).run();
    };

    const highlightDropdown = (
      <div style={{ padding: '8px' }}>
        <ColorPicker
          value={editorState.highlightColor || '#ffff00'}
          onChange={handleHighlightChange}
          presets={[{ label: '预设颜色', colors: PRESET_COLORS }]}
          showText
        />
        <div style={{ marginTop: '8px' }}>
          <button
            onClick={() => editor.chain().focus().unsetHighlight().run()}
            style={{ padding: '4px 8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            清除背景
          </button>
        </div>
      </div>
    );

    return (
      <Dropdown overlay={highlightDropdown} trigger={['click']}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Highlighter size={16} />
          {editorState.highlightColor && (
            <div
              style={{
                position: 'absolute',
                bottom: '0px',
                left: '2px',
                right: '2px',
                height: '2px',
                backgroundColor: editorState.highlightColor,
                borderRadius: '1px',
              }}
            />
          )}
        </div>
      </Dropdown>
    );
  };

  return (
    <div className={styles.menuBarWrapper}>
      <div className={styles.menuBarLeft}>
        <Space>
          <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} title="撤销" Icon={Undo} />
          <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} title="重做" Icon={Redo} />
          <ToolbarButton onClick={() => editor.chain().focus().unsetAllMarks().run()} title="清除格式" Icon={Eraser} />
          <ToolbarButton
            onClick={toggleFormatBrush}
            active={formatBrushActive}
            title={formatBrushActive ? '格式刷已激活，选中文本将自动应用格式' : '复制当前选中文本的格式'}
            Icon={Paintbrush}
          />

          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={!editorState.canBold}
            active={editorState.isBold}
            title="加粗"
            Icon={Bold}
          />

          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={!editorState.canItalic}
            active={editorState.isItalic}
            title="斜体"
            Icon={Italic}
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            disabled={!editorState.canUnderline}
            active={editorState.isUnderline}
            title="下划线"
            Icon={Underline}
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={!editorState.canStrike}
            active={editorState.isStrike}
            title="删除线"
            Icon={Strikethrough}
          />
          <Divider type="vertical" />
          <TextColorButton />
          <HighlightColorButton />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            disabled={!editorState.canCode}
            active={editorState.isCode}
            title="行内代码"
            Icon={Code}
          />

          <ToolbarButton onClick={() => editor.chain().focus().clearNodes().run()} title="清除节点" Icon={RotateCcw} />
          <ToolbarButton onClick={() => editor.chain().focus().setParagraph().run()} active={editorState.isParagraph} title="段落" Icon={FileText} />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            active={editorState.isBulletList}
            title="无序列表"
            Icon={List}
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            active={editorState.isOrderedList}
            title="有序列表"
            Icon={ListOrdered}
          />
          <ToolbarButton onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editorState.isCodeBlock} title="代码块" Icon={Code} />

          <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="水平分割线" Icon={Minus} />
        </Space>
      </div>
      <div>预览</div>
    </div>
  );
};
