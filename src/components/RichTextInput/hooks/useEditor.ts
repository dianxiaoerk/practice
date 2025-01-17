import { useEffect, useRef } from 'react';
import { useEditorConfig } from '../hooks/useEditorConfig';
import { useRichText } from './useRichText';
import type { RichTextInputProps, RichTextInputInstance } from '../types';

/**
 * 使用富文本编辑器的Hook
 */
export const useRichTextEditor = (props: RichTextInputProps) => {
  const instance = useRef<RichTextInputInstance>();
  const { setActiveEditor } = useRichText();

  // 使用 useEditorConfig hook 获取编辑器实例和方法
  const { editor, insertParams } = useEditorConfig(props);

  // 处理编辑器焦点
  useEffect(() => {
    if (editor) {
      const handleFocus = () => {
        const editorInstance: RichTextInputInstance = {
          insertParams,
          getContent: () => ({
            html: editor.getHTML(),
            text: editor.getText(),
            json: editor.getJSON(),
          }),
          setContent: (content: string) => {
            editor.commands.setContent(content);
          },
          clear: () => {
            editor.commands.clearContent();
          },
          focus: () => {
            editor.commands.focus();
          },
          blur: () => {
            editor.commands.blur();
          },
          isEmpty: () => {
            return editor.isEmpty;
          },
          isEditable: () => {
            return editor.isEditable;
          },
          setEditable: (editable: boolean) => {
            editor.setEditable(editable);
          },
        };
        instance.current = editorInstance;
        setActiveEditor(editorInstance);
      };

      editor.on('focus', handleFocus);

      // 清理事件监听
      return () => {
        editor.off('focus', handleFocus);
      };
    }
    return undefined;
  }, [editor, insertParams, setActiveEditor]);

  return {
    editor,
    insertParams,
  } as const;
};
