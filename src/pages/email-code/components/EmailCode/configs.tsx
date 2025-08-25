import { useEditor } from '@tiptap/react';
import { TextStyleKit } from '@tiptap/extension-text-style';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import { useCallback, useState, useMemo } from 'react';
import { Editor } from '@tiptap/core';
import styles from './index.less';
import IndentExtension from './IndentExtension';

const extensions = [
  TextStyleKit,
  StarterKit,
  IndentExtension,
  TextAlign.configure({
    types: ['paragraph', 'heading'],
    defaultAlignment: 'left',
  }),
  Highlight.configure({
    multicolor: true,
  }),
];

const defaultContent = `
<h2>
  Hi there,
</h2>
<p>
  this is a <em>basic</em> example of <strong>Tiptap</strong>. Sure, there are all kind of basic text styles you'd probably expect from a text editor. But wait until you see the lists:
</p>
<ul>
  <li>
    That's a bullet list with one …
  </li>
  <li>
    … or two list items.
  </li>
</ul>
<p>
  Isn't that great? And all of that is editable. But wait, there's more. Let's try a code block:
</p>
<pre><code class="language-css">body {
  display: none;
}</code></pre>
<p>
  I know, I know, this is impressive. It's only the tip of the iceberg though. Give it a try and click a little bit around. Don't forget to check the other examples too.
</p>
<blockquote>
  Wow, that's amazing. Good work, boy! 👏
  <br />
  — Mom
</blockquote>
`;

export const useGetEmailCodeEditorConfigs = () => {
  const editor = useEditor({
    extensions,
    content: defaultContent,
  });

  return {
    editor,
  };
};

export const useGetSourceModeConfigs = (editor: Editor | null) => {
  const [sourceMode, setSourceMode] = useState<boolean>(false);
  const [htmlContent, setHtmlContent] = useState('');

  //切换源码模式;
  const toggleSourceMode = useCallback(() => {
    if (!editor) return;

    if (!sourceMode) {
      // 切换到源码模式，保存当前HTML内容
      const currentHtml = editor.getHTML();
      setHtmlContent(currentHtml);
      setSourceMode(true);
    } else {
      // 切换到富文本模式，应用HTML内容到编辑器
      editor.commands.setContent(htmlContent);
      setSourceMode(false);
    }
  }, [editor, sourceMode, htmlContent]);

  // HTML源码编辑器 - 使用useMemo缓存JSX元素
  const sourceEditor = useMemo(
    () => (
      <textarea
        className={styles.sourceEditor}
        value={htmlContent}
        onChange={(e) => setHtmlContent(e.target.value)}
        rows={20}
        style={{ width: '100%', fontFamily: 'monospace', fontSize: '14px' }}
      />
    ),
    [htmlContent],
  );

  return {
    sourceMode,
    toggleSourceMode,
    sourceEditor,
  };
};
