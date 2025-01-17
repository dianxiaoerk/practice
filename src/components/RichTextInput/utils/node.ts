// 节点操作相关的工具函数
import { _regex } from './constants';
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
 * 获取节点变更数据
 */
export const getNodeChangeData = (nodes: CustomNode[]) => {
  const keys = nodes.map((node) => node._key);
  const datas = nodes.map((node) => decodeExtraData(node?._extra));
  return { keys, datas };
};
