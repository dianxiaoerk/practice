// 转换相关的工具函数
import { _regex, _nameKey } from './constants';
import { encodeExtraData } from './codec';

/**
 * 将文本中的变量占位符转换为自定义节点 - 数据回显
 */
export const transformContentToHtml = (content: string, paramsDescription: Record<string, any> = {}, nodeType: string = 'PARAM_ITEM'): string => {
  if (!content) return '';

  let lastIndex = 0;
  let result = '<p>';

  content.replace(_regex, (match, key, offset) => {
    result += content.slice(lastIndex, offset);
    const paramInfo = paramsDescription[key];
    if (paramInfo) {
      result += `<span data-custom-tag data-type="${nodeType}" _content="${match}" _name="${paramInfo[_nameKey]}" _extra="${encodeExtraData(paramInfo)}"></span>`;
    } else {
      result += match;
    }
    lastIndex = offset + match.length;
    return match;
  });

  result += content.slice(lastIndex);
  result += '</p>';

  return result;
};

/**
 * 将编辑器内容转换为保存格式（纯文本）
 */
export const transformHtmlToContent = (html: string): string => {
  const div = document.createElement('div');
  div.innerHTML = html;
  const customNodes = div.querySelectorAll('span[data-custom-tag]');
  customNodes.forEach((node) => {
    const content = node.getAttribute('_content');
    if (content) {
      node.replaceWith(content);
    }
  });
  return div.textContent?.replace(/\s+/g, ' ').trim() || '';
};

/**
 * 将模板文本中的变量替换为对应的显示值 - 预览
 * 例如: "hello {{_link_1}}" => "hello %{linkName}%"
 */
export const transformTemplateText = (text: string, paramsDescription: Record<string, any>) => {
  if (!text) return '';
  return text.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
    const param = paramsDescription[key];
    return param ? `%{${param[_nameKey]}}%` : match;
  });
};
