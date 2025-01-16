// 节点操作相关的工具函数
import { _regex, getFullTemplate } from './constants';
import type { CustomNode } from '../types';
import { decodeExtraData } from './codec';

/**
 * 从HTML中提取所有变量
 */
export const extractVariablesFromHtml = (html: string | undefined): string[] => {
  if (!html) return [];
  const variables: string[] = [];
  let match;
  while ((match = _regex.exec(html)) !== null) {
    if (match[1]) {
      variables.push(match[1]);
    }
  }
  return variables;
};

/**
 * 插值转换
 */
export const getValueConversion = (str: string) => {
  if (_regex.test(str)) return str.replace(_regex, '$1');
  return getFullTemplate(str);
};

/**
 * 获取节点变更数据
 */
export const getNodeChangeData = (nodes: CustomNode[]) => {
  const keys = nodes.map((node) => getValueConversion(node._content));
  const datas = nodes.map((node) => (typeof node._extra === 'string' ? decodeExtraData(node._extra) : node._extra));
  return { keys, datas };
};
