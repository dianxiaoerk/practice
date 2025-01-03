import { Editor } from '@tiptap/react';

export const parseHTMLToText = (editor: Editor): string => {
  if (!editor) return '';
  const html = editor.getHTML();
  // 自定义解析逻辑，提取纯文本和自定义标签内容
  const div = document.createElement('div');
  div.innerHTML = html;
  const customText = Array.from(div.childNodes)
    .map((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent; // 纯文本节点
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;
        if (element.tagName === 'SPAN' && element.getAttribute('data-custom-tag')) {
          return `${element.textContent}`; // 处理自定义标签
        }
        return element.textContent;
      }
      return '';
    })
    .join('');

  return customText;
};
