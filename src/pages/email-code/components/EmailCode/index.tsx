import styles from './index.less';

import { EditorContent } from '@tiptap/react';

import { useGetEmailCodeEditorConfigs } from '@/pages/email-code/components/EmailCode/configs';
import { MenuBar } from '@/pages/email-code/components/EmailCode/MenuBar';

export default () => {
  // const [sourceMode, setSourceMode] = useState(false);
  // const [previewMode, setPreviewMode] = useState(false);
  // const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  // const [htmlContent, setHtmlContent] = useState('');

  const { editor } = useGetEmailCodeEditorConfigs();

  // 切换源码模式
  // const toggleSourceMode = () => {
  //   if (!editor) return;
  //
  //   if (!sourceMode) {
  //     // 切换到源码模式，保存当前HTML内容
  //     setHtmlContent(editor.getHTML());
  //     setPreviewMode(false); // 关闭预览模式
  //   } else {
  //     // 切换到富文本模式，应用HTML内容到编辑器
  //     editor.commands.setContent(htmlContent);
  //   }
  //   setSourceMode(!sourceMode);
  // };

  // 切换预览模式
  // const togglePreviewMode = () => {
  //   if (!editor) return;
  //
  //   if (!previewMode) {
  //     setSourceMode(false); // 关闭源码模式
  //   }
  //   setPreviewMode(!previewMode);
  // };

  // HTML源码编辑器
  // const SourceEditor = () => (
  //   <textarea
  //     className={styles.sourceEditor}
  //     value={htmlContent}
  //     onChange={(e) => setHtmlContent(e.target.value)}
  //     placeholder="在此编辑HTML源码..."
  //   />
  // );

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
        editor={editor}
        // sourceMode={sourceMode}
        // previewMode={previewMode}
        // onToggleSource={toggleSourceMode}
        // onTogglePreview={togglePreviewMode}
      />
      <EditorContent className={styles.editorContentWrapper} editor={editor} />
      {/*{sourceMode ? <SourceEditor /> : previewMode ? <EmailPreview /> : <EditorContent className={styles.editorContentWrapper} editor={editor} />}*/}
    </div>
  );
};
