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

  // 切换预览模式
  // const togglePreviewMode = () => {
  //   if (!editor) return;
  //
  //   if (!previewMode) {
  //     setSourceMode(false); // 关闭源码模式
  //   }
  //   setPreviewMode(!previewMode);
  // };

  //
  // // 获取设备配置
  // const getDeviceConfig = (device: 'desktop' | 'tablet' | 'mobile') => {
  //   switch (device) {
  //     case 'desktop':
  //       return { width: '600px', name: '电脑端' };
  //     case 'tablet':
  //       return { width: '480px', name: 'iPad端' };
  //     case 'mobile':
  //       return { width: '320px', name: '手机端' };
  //     default:
  //       return { width: '600px', name: '电脑端' };
  //   }
  // };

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

      {/*{sourceMode ? <SourceEditor /> : previewMode ? <EmailPreview /> : <EditorContent className={styles.editorContentWrapper} editor={editor} />}*/}
    </>
  );
});

export default EmailCode;
