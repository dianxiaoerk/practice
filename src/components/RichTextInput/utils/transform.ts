// 转换相关的工具函数
import { _regex, _nameKey } from './constants';
import { encodeExtraData } from './codec';

/** 转换错误类型 */
export class TransformError extends Error {
  constructor(
    message: string,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = 'TransformError';
  }
}

/**
 * 错误处理包装器
 * @param fn 需要包装的函数
 * @param errorMessage 错误信息
 * @returns 包装后的函数
 */
function withErrorHandling<T extends (...args: any[]) => any>(fn: T, errorMessage: string): (...args: Parameters<T>) => ReturnType<T> {
  return (...args: Parameters<T>): ReturnType<T> => {
    try {
      return fn(...args);
    } catch (error) {
      throw new TransformError(`${errorMessage}: ${error instanceof Error ? error.message : String(error)}`, error);
    }
  };
}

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
        result += `<span data-custom-tag data-type="${nodeType}" _key="${match}" _name="${paramInfo[_nameKey]}" _extra="${encodeExtraData(paramInfo)}"></span>`;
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
      node.replaceWith(content);
    }
  });
  return div.textContent?.replace(/\s+/g, ' ').trim() || '';
}, 'HTML转换为内容失败');

/**
 * 将模板文本中的变量替换为对应的显示值 - 预览
 */
export const transformTemplateText = withErrorHandling((text: string, paramsDescription: Record<string, any>) => {
  if (!text) return '';
  return text.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
    const param = paramsDescription[key];
    return param ? `%{${param[_nameKey]}}%` : match;
  });
}, '模板文本转换失败');
