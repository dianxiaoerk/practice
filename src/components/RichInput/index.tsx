import React, { useCallback, useRef, useState } from 'react';
import Editor from '@draft-js-plugins/editor';
import { convertToRaw, EditorState } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import 'draft-js/dist/Draft.css';

const editorStyle: React.CSSProperties = {
  border: '1px solid #ddd',
  borderRadius: '4px',
  padding: '12px',
  minHeight: '200px',
  cursor: 'text',
};

interface RichInputProps {
  onChange?: (value: { text: string; html: string }) => void;
}

export const RichInput: React.FC<RichInputProps> = ({ onChange: onValueChange }) => {
  // 初始化编辑器状态
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());
  const editor = useRef<Editor>(null);

  // 处理编辑器状态变化
  const onChange = useCallback(
    (newEditorState: EditorState) => {
      setEditorState(newEditorState);

      // 获取纯文本内容
      const contentState = newEditorState.getCurrentContent();
      const plainText = contentState.getPlainText();

      // 转换为 HTML
      const rawContentState = convertToRaw(contentState);
      const html = draftToHtml(rawContentState);

      // eslint-disable-next-line no-console
      console.log('Plain Text:', plainText);
      // eslint-disable-next-line no-console
      console.log('HTML:', html);

      // 调用外部的 onChange
      onValueChange?.({ text: plainText, html });
    },
    [onValueChange],
  );

  // 处理点击事件，聚焦编辑器
  const focusEditor = useCallback(() => {
    editor.current?.focus();
  }, []);

  return (
    <div style={editorStyle} onClick={focusEditor}>
      <Editor ref={editor} editorState={editorState} onChange={onChange} placeholder="请输入内容..." />
    </div>
  );
};
