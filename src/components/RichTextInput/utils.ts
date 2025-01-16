import { _nameKey, _regex, CustomNode } from './config';

//加密
export const encodeExtraData = (data: any): string => {
  return btoa(encodeURIComponent(JSON.stringify(data)));
};

//解密;
export const decodeExtraData = (encodedData: string): any => {
  return JSON.parse(decodeURIComponent(atob(encodedData)));
};

// 解析HTML为纯文本
export const parseHTMLToText = (html: string): string => {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
};

// 将文本中的变量占位符转换为自定义节点 - 数据回显
export const transformContentToHtml = (content: string, paramsDescription: Record<string, any> = {}, nodeType: string = 'PARAM_ITEM'): string => {
  if (!content) return '';

  let lastIndex = 0;
  let result = '<p>';

  // 处理每个匹配项
  content.replace(_regex, (match, key, offset) => {
    // 添加匹配项之前的普通文本
    result += content.slice(lastIndex, offset);

    // 添加自定义节点
    const paramInfo = paramsDescription[key];
    if (paramInfo) {
      result += `<span data-custom-tag data-type="${nodeType}" content="${match}" _name="${paramInfo[_nameKey]}" _extra="${encodeExtraData(paramInfo)}"></span>`;
    } else {
      result += match;
    }

    lastIndex = offset + match.length;
    return match;
  });

  // 添加最后一段普通文本
  result += content.slice(lastIndex);
  result += '</p>';

  return result;
};

// 将编辑器内容转换为保存格式（纯文本）
export const transformHtmlToContent = (html: string): string => {
  const div = document.createElement('div');
  div.innerHTML = html;

  // 找到所有自定义节点
  const customNodes = div.querySelectorAll('span[data-custom-tag]');

  // 替换回变量占位符
  customNodes.forEach((node) => {
    const content = node.getAttribute('content');
    if (content) {
      node.replaceWith(content);
    }
  });

  // 获取纯文本内容
  const text = div.textContent || div.innerText || '';

  // 清理多余的空白字符
  return text.replace(/\s+/g, ' ').trim();
};

// 从HTML中提取所有变量
export const extractVariablesFromHtml = (html: string | undefined): string[] => {
  if (!html) return [];

  const regex = /{{([^}]+)}}/g;
  const variables: string[] = [];
  let match;

  while ((match = regex.exec(html)) !== null) {
    if (match[1]) {
      // 确保捕获组存在
      variables.push(match[1]);
    }
  }

  return variables;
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

//组合变更以后key的数据
export const getNodeChangeData = (nodes: CustomNode[]) => {
  const keys = nodes.map((node) => node.key);
  const datas = nodes.map((node) => node._extra);
  return { keys, datas };
};

//插值转换
export const getValueConversion = (str: string) => {
  if (_regex.test(str)) return str.replace(_regex, '$1');
  // 如果字符串是普通形式，则加上 {{}}
  return `{{${str}}}`;
};
