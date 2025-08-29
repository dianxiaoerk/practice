import styles from './index.less';

import { EditorContent } from '@tiptap/react';
import { useRef } from 'react';

import { useGetSourceModeConfigs, useTableDragBounds } from './configs';
import { MenuBar } from './MenuBar';
import { useEmailCodeContext } from './emailCodeContext';
import { SmartBubbleMenu } from './SmartBubbleMenu';
import { ButtonStylePanel } from './MenuBar/ButtonStylePanel';

export default () => {
  // const [previewMode, setPreviewMode] = useState(false);
  // const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const { editor, editorState } = useEmailCodeContext();
  const editorRef = useRef<HTMLDivElement>(null);

  const { sourceMode, toggleSourceMode, sourceEditor } = useGetSourceModeConfigs(editor);

  // 使用表格拖拽边界控制 Hook
  useTableDragBounds(editor, sourceMode, editorRef);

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
      <MenuBar
        sourceMode={sourceMode}
        // previewMode={previewMode}
        onToggleSource={toggleSourceMode}
        // onTogglePreview={togglePreviewMode}
      />
      {/* 按钮样式控制面板 */}
      {!sourceMode && editorState.isButtonSelected && <ButtonStylePanel />}

      {sourceMode ? (
        sourceEditor
      ) : (
        <>
          <div ref={editorRef}>
            <EditorContent className={styles.editorCodeWrapper} editor={editor} />
          </div>
          {editor && <SmartBubbleMenu />}
        </>
      )}

      {/*{sourceMode ? <SourceEditor /> : previewMode ? <EmailPreview /> : <EditorContent className={styles.editorContentWrapper} editor={editor} />}*/}
    </>
  );
};
