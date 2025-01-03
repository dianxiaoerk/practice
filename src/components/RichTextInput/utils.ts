export const parseHTMLToText = (html: string): string => {
  if (!html) return '';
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

/***
 * 替换 HTML 内容中的指定值
 * @param html - HTML 字符串
 * @param targetValue - 要替换的值
 * @param newContent - 新的内容
 * @returns 替换后的 HTML 字符串
 */
export const replaceSpanContent = (html: string, targetValue: string, newContent: string) => {
  if (!html || !targetValue || !newContent) {
    console.error('缺少必要参数');
    return html;
  }

  // 正则表达式匹配带有指定 submit-value 的 <span> 标签
  const regex = new RegExp(`<span([^>]*\\bsubmit-value="${targetValue}"[^>]*)>(.*?)</span>`, 'g');

  // 替换匹配到的内容
  const updatedHtml = html.replace(regex, (_, attrs) => {
    // 保留原始的属性部分 (attrs)，替换内容部分为 newContent
    return `<span${attrs}>${newContent}</span>`;
  });

  return updatedHtml;
};
