// 转换相关的工具函数
import { _regex, _nameKey, getFullTemplate } from './constants';
import { encodeExtraData } from './codec';
import { withErrorHandling } from './errorHandler';

/**
 * 将文本中的变量占位符转换为自定义节点 - 数据回显
 */
export const transformContentToHtml = withErrorHandling(
  (content: string, paramsDescription: Record<string, any> = {}, nodeType: string = 'PARAM_ITEM'): string => {
    if (!content) return '';

    let lastIndex = 0;
    let result = '<p>';

    content.replace(_regex, (match, key, offset) => {
      result += content.slice(lastIndex, offset);
      const paramInfo = paramsDescription[key];
      if (paramInfo) {
        const key = _regex.test(match) ? match.replace(_regex, '$1') : match;
        result += `<span data-custom-tag data-type="${nodeType}" _key="${key}" _extra="${encodeExtraData(paramInfo)}"></span>`;
      } else {
        result += match;
      }
      lastIndex = offset + match.length;
      return match;
    });

    result += content.slice(lastIndex);
    result += '</p>';

    return result;
  },
  '转换内容到HTML失败',
);

/**
 * 将编辑器内容转换为保存格式（纯文本）
 */
export const transformHtmlToContent = withErrorHandling((html: string): string => {
  const div = document.createElement('div');
  div.innerHTML = html;
  const customNodes = div.querySelectorAll('span[data-custom-tag]');
  customNodes.forEach((node) => {
    const content = node.getAttribute('_key');
    if (content) {
      node.replaceWith(getFullTemplate(content));
    }
  });
  return div.textContent?.replace(/\s+/g, ' ').trim() || '';
}, 'HTML转换为内容失败');

/**
 * 将模板文本中的变量替换为对应的显示值 - 预览
 */
export const transformTemplateText = withErrorHandling((text: string, paramsDescription: Record<string, any>) => {
  if (!text) return '';
  return text.replace(_regex, (match, key) => {
    const param = paramsDescription[key];
    return param ? `%{${param[_nameKey]}}%` : match;
  });
}, '模板文本转换失败');
