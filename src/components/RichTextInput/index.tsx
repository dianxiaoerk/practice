import { EditorContent } from '@tiptap/react';
import styles from './index.less';
import React, { useImperativeHandle } from 'react';
import { useEditorConfig, UseEditorConfigProps } from './config';

type insertParamsOptions = {
  name: string;
  value: string;
  extraData?: Record<string, any>;
};

type RichTextInputProps = UseEditorConfigProps;
export type RichTextInputInstance = {
  insertParams: (options: insertParamsOptions) => void;
};

export const RichTextInput = React.forwardRef<RichTextInputInstance, RichTextInputProps>(({ onChange, value, onRichTextChange }, ref) => {
  const { editor, insertParams } = useEditorConfig({ onChange, value, onRichTextChange });
  useImperativeHandle(ref, () => {
    return {
      insertParams,
    };
  });

  return (
    <div>
      <EditorContent editor={editor} className={styles.tiptapEditor} />
    </div>
  );
});
