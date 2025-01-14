import { EditorContent } from '@tiptap/react';
import styles from './index.less';
import React, { useEffect, useRef, memo } from 'react';
import { useEditorConfig, UseEditorConfigProps, InsertParamsOptions } from './config';
import { useRichText } from './context';
import classNames from 'classnames';

export enum LineMode {
  /** 单行 */
  SINGLE = 'SINGLE',
  /** 多行 */
  MULTI = 'MULTI',
}

type RichTextInputProps = UseEditorConfigProps & {
  /** 参数点击回调 */
  onParamClick?: (data: {
    content: string;
    name: string;
    extraData: Record<string, any>;
    /** 更新节点属性的方法 */
    updateAttributes: (attrs: Record<string, any>) => void;
  }) => void;
  /** 编辑器模式 */
  lineMode?: LineMode;
  /*** 高度 */
  height?: number;
};

/** 富文本编辑器实例接口 */
export type RichTextInputInstance = {
  /** 插入参数到编辑器 */
  insertParams: (options: InsertParamsOptions) => void;
};

/**
 * 使用富文本编辑器的Hook
 */
const useRichTextEditor = (props: RichTextInputProps) => {
  const { onChange, value, onRichTextChange, onParamClick, extraDataName } = props;
  const instance = useRef<RichTextInputInstance>();
  const { setActiveEditor } = useRichText();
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
      editor.on('focus', () => {
        instance.current = { insertParams };
        setActiveEditor({ insertParams });
      });
    }
  }, [editor, setActiveEditor, insertParams]);

  return {
    editor,
    insertParams,
  };
};

/**
 * 富文本编辑器内容组件
 */
const EditorContentWrapper = memo(({ editor, lineMode, height }: { editor: any; lineMode: LineMode; height?: number }) => (
  <div>
    <EditorContent
      editor={editor}
      className={classNames(styles.tiptapEditor, {
        [styles.single as string]: lineMode === LineMode.SINGLE,
      })}
      style={{ height }}
    />
  </div>
));

/**
 * 富文本编辑器组件
 * 支持插入自定义参数节点，并在保存时转换为纯文本格式
 */
export const RichTextInput = memo(({ lineMode = LineMode.SINGLE, height, ...props }: RichTextInputProps) => {
  const { editor } = useRichTextEditor(props);

  if (!editor) {
    return null;
  }

  return <EditorContentWrapper editor={editor} lineMode={lineMode} height={height} />;
});
