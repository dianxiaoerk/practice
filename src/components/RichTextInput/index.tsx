import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import styles from './index.less';
import { createCustomRichNode } from './customNode';
import ParamItem from './customNode/ParamItem';
import Placeholder from '@tiptap/extension-placeholder';
import { parseHTMLToText } from './utils';
import React, { useImperativeHandle } from 'react';

const PARAM_ITEM = createCustomRichNode({
  name: 'PARAM_ITEM',
  component: ParamItem,
});

type insertParamsOptions = {
  name: string;
  value: string;
  extraData?: Record<string, any>;
};

type RichTextInputProps = {
  value?: string;
  onChange?: (value: string) => void;
  onRichTextChange?: (options: insertParamsOptions) => void;
};

export type RichTextInputInstance = {
  insertParams: (options: insertParamsOptions) => void;
};

export const RichTextInput = React.forwardRef<RichTextInputInstance, RichTextInputProps>(({ onChange, value }, ref) => {
  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: value,
    onUpdate: ({ editor }) => {
      const text = parseHTMLToText(editor);
      // eslint-disable-next-line no-console
      console.log(text, 'text');
      onChange?.(text);
    },
  });
  // eslint-disable-next-line no-console
  console.log(value, 'value');
  // const insertCustomTag = () => {
  //   if (editor) {
  //     editor.commands.insertContent({
  //       type: 'PARAM_ITEM',
  //       attrs: {
  //         content: '自定义节点内容',
  //       },
  //     });
  //   }
  // };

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
          content: name,
          submitValue: value,
          extraData: extraData || {},
        },
      })
      .focus()
      .run();
    // eslint-disable-next-line no-console
    console.log(editor.getHTML(), 'html');
    onChange?.(parseHTMLToText(editor));
  };

  useImperativeHandle(ref, () => {
    return {
      // insertCustomTag,
      insertParams,
    };
  });

  return (
    <div>
      <EditorContent editor={editor} className={styles.tiptapEditor} />
    </div>
  );
});
