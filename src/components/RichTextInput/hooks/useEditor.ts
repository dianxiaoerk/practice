import { useEffect, useRef } from 'react';
import { useEditorConfig } from '../hooks/useEditorConfig';
import { useRichText } from './useRichText';
import type { RichTextInputProps, RichTextInputInstance } from '../types';

/**
 * 使用富文本编辑器的Hook
 */
export const useRichTextEditor = (props: RichTextInputProps) => {
  const { onChange, value, onRichTextChange, onParamClick, extraDataName } = props;
  const instance = useRef<RichTextInputInstance>();
  const { setActiveEditor } = useRichText();

  // 使用 useEditorConfig hook 获取编辑器实例和方法
  const { editor, insertParams } = useEditorConfig({
    onChange,
    value,
    onRichTextChange,
    onParamClick,
    extraDataName,
  });

  // 处理编辑器焦点
  useEffect(() => {
    if (editor) {
      const handleFocus = () => {
        const editorInstance: RichTextInputInstance = { insertParams };
        instance.current = editorInstance;
        setActiveEditor(editorInstance);
      };

      editor.on('focus', handleFocus);

      // 清理事件监听
      return () => {
        editor.off('focus', handleFocus);
      };
    }
  }, [editor, setActiveEditor, insertParams]);

  return {
    editor,
    insertParams,
  } as const;
};
