import { useState, useEffect, useCallback } from 'react';
import { Editor } from '@tiptap/react';

// 字体族配置
export const FONT_FAMILIES = [
  {
    name: '默认',
    value: '',
    preview: 'inherit',
  },
  {
    name: '宋体',
    value: 'SimSun, serif',
    preview: 'SimSun, serif',
  },
  {
    name: '黑体',
    value: 'SimHei, sans-serif',
  },
  {
    name: '微软雅黑',
    value: 'Microsoft YaHei, sans-serif',
  },
  {
    name: '楷体',
    value: 'KaiTi, serif',
  },
  {
    name: 'Arial',
    value: 'Arial, sans-serif',
  },
  {
    name: 'Times New Roman',
    value: 'Times New Roman, serif',
  },
  {
    name: 'Helvetica',
    value: 'Helvetica, sans-serif',
  },
  {
    name: 'Georgia',
    value: 'Georgia, serif',
  },
];

// 字体大小配置
export const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24];

// 通用编辑器属性管理Hook
export const useEditorAttribute = (editor: Editor | null, attributeName: string, styleKey: string = 'textStyle') => {
  const [currentValue, setCurrentValue] = useState<string>('');

  // 监听编辑器状态变化
  useEffect(() => {
    if (!editor) return;

    const updateValue = () => {
      const attributes = editor.getAttributes(styleKey);
      const value = attributes[attributeName] || '';
      setCurrentValue(value);
    };

    // 初始化值
    updateValue();

    // 监听编辑器更新事件
    editor.on('selectionUpdate', updateValue);
    editor.on('transaction', updateValue);

    return () => {
      editor.off('selectionUpdate', updateValue);
      editor.off('transaction', updateValue);
    };
  }, [editor, attributeName, styleKey]);

  return currentValue;
};

// 字体管理Hook
export const useFontFamily = (editor: Editor | null) => {
  const currentFont = useEditorAttribute(editor, 'fontFamily');

  const setFontFamily = useCallback(
    (fontValue: string) => {
      if (!editor) return;

      if (fontValue) {
        editor.chain().focus().setFontFamily(fontValue).run();
      } else {
        editor.chain().focus().unsetFontFamily().run();
      }
    },
    [editor],
  );

  const canSetFontFamily = useCallback(() => {
    if (!editor) return false;
    return editor.can().setFontFamily('Arial');
  }, [editor]);

  return {
    currentFont,
    setFontFamily,
    canSetFontFamily: canSetFontFamily(),
  };
};

// 字体大小管理Hook
export const useFontSize = (editor: Editor | null) => {
  const currentSize = useEditorAttribute(editor, 'fontSize') || '14px';

  const setFontSize = useCallback(
    (sizeValue: string) => {
      if (!editor) return;

      if (sizeValue) {
        editor.chain().focus().setFontSize(sizeValue).run();
      } else {
        editor.chain().focus().unsetFontSize().run();
      }
    },
    [editor],
  );

  const canSetFontSize = useCallback(() => {
    if (!editor) return false;
    return editor.can().setFontSize('14px');
  }, [editor]);

  return {
    currentSize,
    setFontSize,
    canSetFontSize: canSetFontSize(),
  };
};

// 文字颜色管理Hook
export const useTextColor = (editor: Editor | null) => {
  const currentColor = useEditorAttribute(editor, 'color');

  const setTextColor = useCallback(
    (colorValue: string) => {
      if (!editor) return;

      if (colorValue) {
        editor.chain().focus().setColor(colorValue).run();
      } else {
        editor.chain().focus().unsetColor().run();
      }
    },
    [editor],
  );

  const canSetColor = useCallback(() => {
    if (!editor) return false;
    return editor.can().setColor('#000000');
  }, [editor]);

  return {
    currentColor,
    setTextColor,
    canSetColor: canSetColor(),
  };
};

// 行高管理Hook
export const useLineHeight = (editor: Editor | null) => {
  const currentLineHeight = useEditorAttribute(editor, 'lineHeight') || '1.5';

  const setLineHeight = useCallback(
    (lineHeightValue: string) => {
      if (!editor) return;

      editor.chain().focus().setLineHeight(lineHeightValue).run();
    },
    [editor],
  );

  const canSetLineHeight = useCallback(() => {
    if (!editor) return false;
    return editor.can().setLineHeight('1.5');
  }, [editor]);

  return {
    currentLineHeight,
    setLineHeight,
    canSetLineHeight: canSetLineHeight(),
  };
};

// 文本对齐管理Hook
export const useTextAlign = (editor: Editor | null) => {
  const getCurrentAlignment = useCallback(() => {
    if (!editor) return 'left';

    if (editor.isActive({ textAlign: 'left' })) return 'left';
    if (editor.isActive({ textAlign: 'center' })) return 'center';
    if (editor.isActive({ textAlign: 'right' })) return 'right';
    if (editor.isActive({ textAlign: 'justify' })) return 'justify';

    return 'left'; // 默认左对齐
  }, [editor]);

  const setTextAlign = useCallback(
    (alignment: string) => {
      if (!editor) return;

      editor.chain().focus().setTextAlign(alignment).run();
    },
    [editor],
  );

  const canSetTextAlign = useCallback(() => {
    if (!editor) return false;
    return editor.can().setTextAlign('left');
  }, [editor]);

  return {
    currentAlignment: getCurrentAlignment(),
    setTextAlign,
    canSetTextAlign: canSetTextAlign(),
    isAlignLeft: editor?.isActive({ textAlign: 'left' }) ?? false,
    isAlignCenter: editor?.isActive({ textAlign: 'center' }) ?? false,
    isAlignRight: editor?.isActive({ textAlign: 'right' }) ?? false,
    isAlignJustify: editor?.isActive({ textAlign: 'justify' }) ?? false,
  };
};

// 列表缩进管理Hook
export const useListIndent = (editor: Editor | null) => {
  // 增加缩进
  const increaseIndent = useCallback(() => {
    if (!editor) return;

    // 只对列表项进行缩进
    if (editor.isActive('listItem')) {
      editor.chain().focus().sinkListItem('listItem').run();
    }
  }, [editor]);

  // 减少缩进
  const decreaseIndent = useCallback(() => {
    if (!editor) return;

    // 只对列表项进行缩进
    if (editor.isActive('listItem')) {
      editor.chain().focus().liftListItem('listItem').run();
    }
  }, [editor]);

  // 检查是否可以增加缩进
  const canIncreaseIndent = useCallback(() => {
    if (!editor) return false;

    // 只有在列表项中才能缩进
    return editor.isActive('listItem') && editor.can().sinkListItem('listItem');
  }, [editor]);

  // 检查是否可以减少缩进
  const canDecreaseIndent = useCallback(() => {
    if (!editor) return false;

    // 只有在列表项中才能减少缩进
    return editor.isActive('listItem') && editor.can().liftListItem('listItem');
  }, [editor]);

  return {
    increaseIndent,
    decreaseIndent,
    canIncreaseIndent: canIncreaseIndent(),
    canDecreaseIndent: canDecreaseIndent(),
  };
};

// 背景颜色管理Hook - 用于控制字体背景色（高亮效果）
export const useBackgroundColor = (editor: Editor | null) => {
  const getCurrentBackgroundColor = useCallback(() => {
    if (!editor) return '';

    // 获取当前高亮颜色
    const attrs = editor.getAttributes('highlight');
    return attrs.color || '';
  }, [editor]);

  const setBackgroundColor = useCallback(
    (colorValue: string) => {
      if (!editor) return;

      if (colorValue) {
        editor.chain().focus().setHighlight({ color: colorValue }).run();
      } else {
        editor.chain().focus().unsetHighlight().run();
      }
    },
    [editor],
  );

  const canSetBackgroundColor = useCallback(() => {
    if (!editor) return false;
    return editor.can().setHighlight({ color: '#ffff00' });
  }, [editor]);

  return {
    currentBackgroundColor: getCurrentBackgroundColor(),
    setBackgroundColor,
    canSetBackgroundColor: canSetBackgroundColor(),
    isHighlighted: editor?.isActive('highlight') ?? false,
  };
};

// 内容区域背景颜色管理Hook - 用于控制整个编辑器内容区域的背景色
export const useContentBackgroundColor = (editor: Editor | null) => {
  const [currentBackgroundColor, setCurrentBackgroundColor] = useState<string>('');

  const getCurrentBackgroundColor = useCallback(() => {
    return currentBackgroundColor;
  }, [currentBackgroundColor]);

  const setBackgroundColor = useCallback(
    (colorValue: string) => {
      if (!editor) return;

      // 获取编辑器的DOM元素
      const editorElement = editor.view.dom as HTMLElement;
      const editorWrapper = (editorElement.closest('.ProseMirror') as HTMLElement) || editorElement;

      if (colorValue) {
        // 设置整个编辑器内容区域的背景色
        editorWrapper.style.backgroundColor = colorValue;
        setCurrentBackgroundColor(colorValue);
      } else {
        // 清除背景色
        editorWrapper.style.backgroundColor = '';
        setCurrentBackgroundColor('');
      }
    },
    [editor],
  );

  const canSetBackgroundColor = useCallback(() => {
    return !!editor;
  }, [editor]);

  return {
    currentBackgroundColor: getCurrentBackgroundColor(),
    setBackgroundColor,
    canSetBackgroundColor: canSetBackgroundColor(),
  };
};
