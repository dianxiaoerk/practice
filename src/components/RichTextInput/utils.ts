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

// 将文本中的变量占位符转换为自定义节点
export const transformContentToHtml = (content: string, paramsDescription: Record<string, any> = {}, nodeType: string = 'PARAM_ITEM'): string => {
  if (!content) return '';

  // 匹配 {{xxx}} 格式的变量
  const regex = /{{([^}]+)}}/g;
  let lastIndex = 0;
  let result = '<p>';

  // 处理每个匹配项
  content.replace(regex, (match, key, offset) => {
    // 添加匹配项之前的普通文本
    result += content.slice(lastIndex, offset);

    // 添加自定义节点
    const paramInfo = paramsDescription[key];
    if (paramInfo) {
      result += `<span data-custom-tag data-type="${nodeType}" content="${match}" name="${paramInfo.frontName}" extra-data="${encodeExtraData(paramInfo)}"></span>`;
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
 * 将模板文本中的变量替换为对应的显示值
 * 例如: "hello {{_link_1}}" => "hello %{linkName}%"
 */
export const transformTemplateText = (text: string, paramsDescription: Record<string, any>) => {
  if (!text) return '';
  return text.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
    const param = paramsDescription[key];
    return param ? `%{${param.frontName}}%` : match;
  });
};

// 添加更多工具函数
export const getWordCount = (text: string): number => {
  return text.trim().split(/\s+/).length;
};

export const isEditorEmpty = (html: string): boolean => {
  return !html || html === '<p></p>';
};
