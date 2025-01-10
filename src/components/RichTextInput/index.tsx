import { EditorContent } from '@tiptap/react';
import styles from './index.less';
import React, { useEffect, useImperativeHandle, useRef, memo } from 'react';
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
 * 富文本编辑器组件
 * 支持插入自定义参数节点，并在保存时转换为纯文本格式
 */
export const RichTextInput = memo(
  React.forwardRef<RichTextInputInstance, RichTextInputProps>(
    ({ onChange, value, onRichTextChange, onParamClick, lineMode = LineMode.SINGLE, height, extraDataName }, ref) => {
      const instance = useRef<RichTextInputInstance>();
      const { setActiveEditor } = useRichText();
      const { editor, insertParams } = useEditorConfig({
        onChange,
        value,
        onRichTextChange,
        onParamClick,
        extraDataName,
      });

      useEffect(() => {
        if (editor) {
          editor.on('focus', () => {
            setActiveEditor(instance.current!);
          });
        }
      }, [editor, setActiveEditor]);

      useImperativeHandle(ref, () => {
        const instanceValue = {
          insertParams,
        };
        instance.current = instanceValue;
        return instanceValue;
      }, [insertParams]);

      return (
        <div>
          <EditorContent
            editor={editor}
            className={classNames(styles.tiptapEditor, {
              [styles.single as string]: lineMode === LineMode.SINGLE,
            })}
            style={{ height }}
          />
        </div>
      );
    },
  ),
);
