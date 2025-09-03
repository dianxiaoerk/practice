import styles from './index.less';

import { EditorContent } from '@tiptap/react';
import { useRef, forwardRef, useImperativeHandle } from 'react';

import { useGetEmailCodeEditorConfigs, useGetSourceModeConfigs, useTableDragBounds } from './configs';
import { MenuBar } from './MenuBar';
import { SmartBubbleMenu } from './SmartBubbleMenu';
import { ButtonStylePanel } from './MenuBar/ButtonStylePanel';
import { ParamConfigs } from './MenuBar/type';
import { Editor } from '@tiptap/core';

export type EmailCodeProps = {
  value?: string;
  onChange?: (str: string) => void;
  paramConfigs?: ParamConfigs;
};

export interface EmailCodeRef {
  editor: Editor | null;
  editorState: any;
  paramConfigs: ParamConfigs;
}

const EmailCode = forwardRef<EmailCodeRef, EmailCodeProps>(({ value, onChange, paramConfigs = {} }, ref) => {
  const { editor, editorState } = useGetEmailCodeEditorConfigs({ value, onChange });
  const editorRef = useRef<HTMLDivElement>(null);

  const { sourceMode, toggleSourceMode, sourceEditor } = useGetSourceModeConfigs(editor, value, onChange);

  // 使用表格拖拽边界控制 Hook
  useTableDragBounds(editor, sourceMode, editorRef);

  // 暴露 ref 接口
  useImperativeHandle(
    ref,
    () => ({
      editor,
      editorState,
      paramConfigs,
    }),
    [editor, editorState, paramConfigs],
  );

  return (
    <>
      <MenuBar sourceMode={sourceMode} onToggleSource={toggleSourceMode} editor={editor} editorState={editorState} paramConfigs={paramConfigs} />
      {/* 按钮样式控制面板 */}
      {!sourceMode && editorState.isButtonSelected && <ButtonStylePanel editorState={editorState} editor={editor} />}

      {sourceMode ? (
        sourceEditor
      ) : (
        <>
          <div ref={editorRef}>
            <EditorContent className={styles.editorCodeWrapper} editor={editor} />
          </div>
          {editor && <SmartBubbleMenu editor={editor} editorState={editorState} paramConfigs={paramConfigs} />}
        </>
      )}
    </>
  );
});

export default EmailCode;
