import { EditorContent } from '@tiptap/react';
import styles from './index.less';
import React, { useImperativeHandle } from 'react';
import { useEditorConfig, UseEditorConfigProps, InsertParamsOptions } from './config';

type RichTextInputProps = UseEditorConfigProps;

/** 富文本编辑器实例接口 */
export type RichTextInputInstance = {
  /** 插入参数到编辑器 */
  insertParams: (options: InsertParamsOptions) => void;
};

/**
 * 富文本编辑器组件
 * 支持插入自定义参数节点，并在保存时转换为纯文本格式
 */
export const RichTextInput = React.forwardRef<RichTextInputInstance, RichTextInputProps>(({ onChange, value, extraData, onRichTextChange }, ref) => {
  const { editor, insertParams } = useEditorConfig({ onChange, value, extraData, onRichTextChange });

  useImperativeHandle(ref, () => ({
    insertParams,
  }));

  return (
    <div>
      <EditorContent editor={editor} className={styles.tiptapEditor} />
    </div>
  );
});
