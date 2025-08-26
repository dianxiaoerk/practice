import { FC, useCallback, useEffect, useState } from 'react';
import { BrushCleaning } from 'lucide-react';
import { ToolbarButton } from './ToolbarButton';
import { useEmailCodeContext } from '../emailCodeContext';

export const FormatBrushes: FC = () => {
  const { editor } = useEmailCodeContext();

  // 格式刷状态管理
  const [formatBrushActive, setFormatBrushActive] = useState(false);
  const [copiedFormat, setCopiedFormat] = useState<any>(null);

  // 复制当前选中文本的格式
  const copyFormat = useCallback(() => {
    if (!editor) return null;

    // 获取当前位置的格式（选中文本的开始位置或光标位置）
    const textStyleAttrs = editor.getAttributes('textStyle');
    const highlightAttrs = editor.getAttributes('highlight');

    return {
      textStyle: {
        color: textStyleAttrs.color || null,
        fontFamily: textStyleAttrs.fontFamily || null,
        fontSize: textStyleAttrs.fontSize || null,
      },
      highlight: {
        color: highlightAttrs.color || null,
      },
      marks: {
        bold: editor.isActive('bold'),
        italic: editor.isActive('italic'),
        underline: editor.isActive('underline'),
        strike: editor.isActive('strike'),
        code: editor.isActive('code'),
      },
    };
  }, [editor]);

  // 应用格式
  const applyFormat = useCallback(
    (format: any) => {
      if (!format || !editor) return;

      const { from, to } = editor.state.selection;

      // 确保有选中的文本
      if (from === to) return;

      let chain = editor.chain().focus();

      // 先清除选中文本的所有格式
      chain = chain.unsetAllMarks();

      // 应用文字样式
      if (format.textStyle.color) {
        chain = chain.setColor(format.textStyle.color);
      }
      if (format.textStyle.fontFamily) {
        chain = chain.setFontFamily(format.textStyle.fontFamily);
      }
      if (format.textStyle.fontSize) {
        chain = chain.setFontSize(format.textStyle.fontSize);
      }

      // 应用背景色
      if (format.highlight.color) {
        chain = chain.setHighlight({ color: format.highlight.color });
      }

      // 应用格式标记
      if (format.marks.bold) {
        chain = chain.setBold();
      }
      if (format.marks.italic) {
        chain = chain.setItalic();
      }
      if (format.marks.underline) {
        chain = chain.setUnderline();
      }
      if (format.marks.strike) {
        chain = chain.setStrike();
      }
      if (format.marks.code) {
        chain = chain.setCode();
      }

      chain.run();
    },
    [editor],
  );

  // 格式刷切换 - 复制格式和激活/取消
  const toggleFormatBrush = useCallback(() => {
    if (!formatBrushActive) {
      // 复制当前格式并激活格式刷
      const format = copyFormat();
      if (format) {
        setCopiedFormat(format);
        setFormatBrushActive(true);
      }
    } else {
      // 取消格式刷
      setFormatBrushActive(false);
      setCopiedFormat(null);
    }
  }, [formatBrushActive, copyFormat]);

  // 监听编辑器选择变化，格式刷激活时自动应用格式
  useEffect(() => {
    if (!editor || !formatBrushActive || !copiedFormat) return;

    const handleMouseUp = () => {
      // 延迟检查选择状态，确保选择已完成
      setTimeout(() => {
        const { from, to } = editor.state.selection;

        if (from !== to) {
          // 有选中文本，应用格式并取消格式刷
          applyFormat(copiedFormat);
          setFormatBrushActive(false);
          setCopiedFormat(null);
        }
      }, 10);
    };

    // 监听鼠标释放事件
    editor.view.dom.addEventListener('mouseup', handleMouseUp);

    return () => {
      editor.view.dom.removeEventListener('mouseup', handleMouseUp);
    };
  }, [formatBrushActive, copiedFormat, applyFormat, editor]);
  return (
    <ToolbarButton
      onClick={toggleFormatBrush}
      active={formatBrushActive}
      title={formatBrushActive ? '格式刷已激活，选中文本将自动应用格式' : '复制当前选中文本的格式'}
      Icon={BrushCleaning}
    />
  );
};
