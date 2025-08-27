import styles from './index.less';

import { EditorContent } from '@tiptap/react';
import { useRef } from 'react';

import { useGetSourceModeConfigs, useTableDragBounds } from './configs';
import { MenuBar } from './MenuBar';
import { BubbleMenu } from '@tiptap/react/menus';
import { useEmailCodeContext } from './emailCodeContext';

export default () => {
  // const [previewMode, setPreviewMode] = useState(false);
  // const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const { editor } = useEmailCodeContext();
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
    <div>
      <MenuBar
        sourceMode={sourceMode}
        // previewMode={previewMode}
        onToggleSource={toggleSourceMode}
        // onTogglePreview={togglePreviewMode}
      />
      {sourceMode ? (
        sourceEditor
      ) : (
        <>
          <div ref={editorRef}>
            <EditorContent className={styles.editorContentWrapper} editor={editor} />
          </div>
          {editor && (
            <BubbleMenu editor={editor} options={{ autoPlacement: true, offset: 8 }}>
              <div className={styles.bubbleMenuWrapper}>
                <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'is-active' : ''}>
                  粗体
                </button>
              </div>
            </BubbleMenu>
          )}
        </>
      )}

      {/*{sourceMode ? <SourceEditor /> : previewMode ? <EmailPreview /> : <EditorContent className={styles.editorContentWrapper} editor={editor} />}*/}
    </div>
  );
};
