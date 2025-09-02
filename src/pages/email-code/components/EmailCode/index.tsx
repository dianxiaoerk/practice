import styles from './index.less';

import { EditorContent } from '@tiptap/react';
import { useRef, forwardRef, useImperativeHandle } from 'react';

import { useGetEmailCodeEditorConfigs, useGetSourceModeConfigs, useTableDragBounds } from './configs';
import { MenuBar } from './MenuBar';
import { SmartBubbleMenu } from './SmartBubbleMenu';
import { ButtonStylePanel } from './MenuBar/ButtonStylePanel';
import { EmailPreview } from './EmailPreview';
import { ParamConfigs } from './MenuBar/type';
import { Editor } from '@tiptap/core';
import { useState } from 'react';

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
  const [previewMode, setPreviewMode] = useState(false);

  const { sourceMode, toggleSourceMode, sourceEditor } = useGetSourceModeConfigs(editor, value, onChange);

  // 切换预览模式
  const togglePreviewMode = () => {
    if (!editor) return;

    if (!previewMode) {
      // 进入预览模式时关闭源码模式
      if (sourceMode) {
        toggleSourceMode();
      }
    }
    setPreviewMode(!previewMode);
  };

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
      <MenuBar
        sourceMode={sourceMode}
        previewMode={previewMode}
        onToggleSource={toggleSourceMode}
        onTogglePreview={togglePreviewMode}
        editor={editor}
        editorState={editorState}
        paramConfigs={paramConfigs}
      />
      {/* 按钮样式控制面板 */}
      {!sourceMode && !previewMode && editorState.isButtonSelected && <ButtonStylePanel editorState={editorState} editor={editor} />}

      {sourceMode ? (
        sourceEditor
      ) : previewMode ? (
        <EmailPreview content={editor?.getHTML() || ''} />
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
