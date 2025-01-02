import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import styles from './index.less';
import { createCustomRichNode } from './customNode';
import ParamItem from './customNode/ParamItem';
import { ObjectIcon } from '@/assets/icon';
import Placeholder from '@tiptap/extension-placeholder';

const PARAM_ITEM = createCustomRichNode({
  name: 'PARAM_ITEM',
  component: ParamItem,
});

export const RichInput = () => {
  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: '',
    // onUpdate: ({ editor }) => {
    //   console.log('实时更新的 HTML 内容:', editor.getHTML());
    //   console.log('实时更新的 JSON 内容:', editor.getJSON());
    //   console.log('实时更新的 TEXT 内容:', editor.getText());
    //   console.log('自定义解析后的内容:', parseHTMLToText(editor));
    // },
  });
  const insertCustomTag = () => {
    if (editor) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: 'PARAM_ITEM',
          attrs: {
            content: '自定义节点内容',
            submitValue: 'example_value',
          },
        })
        .run();
    }
  };

  return (
    <div>
      <span className={styles['param-item']}>2432432</span>
      <ObjectIcon />
      <div>
        <button onClick={insertCustomTag}>插入带样式的文字</button>
      </div>
      <EditorContent editor={editor} className={styles.tiptapEditor} />
    </div>
  );
};
