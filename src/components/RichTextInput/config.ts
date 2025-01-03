import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from './customNode';
import ParamItem from './customNode/ParamItem';
import { parseHTMLToText } from './utils';
import Placeholder from '@tiptap/extension-placeholder';

const PARAM_ITEM = createCustomRichNode({
  name: 'PARAM_ITEM',
  component: ParamItem,
});

type insertParamsOptions = {
  name: string;
  value: string;
  extraData?: Record<string, any>;
};

export type UseEditorConfigProps = {
  onChange?: (value: string) => void;
  value?: string;
  onRichTextChange?: (options: insertParamsOptions) => void;
};

export const useEditorConfig = ({ onChange, value, onRichTextChange }: UseEditorConfigProps) => {
  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: value,
    onUpdate: ({ editor }) => {
      const text = parseHTMLToText(editor.getHTML());
      // eslint-disable-next-line no-console
      console.log(text, 'text');
      onChange?.(text);
    },
  });

  const insertParams = (options: insertParamsOptions) => {
    const { name, value, extraData } = options;
    if (!editor) return;
    if (!name || !value) {
      console.error('insertParams 缺少必要参数');
      return;
    }

    editor
      .chain()
      .focus()
      .insertContent({
        type: 'PARAM_ITEM',
        attrs: {
          content: value,
          name,
          ['extra-data']: extraData || {},
          other: {},
        },
      })
      .focus()
      .run();
    // eslint-disable-next-line no-console
    console.log(editor.getHTML(), 'html');
    onChange?.(parseHTMLToText(editor.getHTML()));
    onRichTextChange?.({ name, value, extraData });
  };

  return {
    editor,
    insertParams,
  };
};
