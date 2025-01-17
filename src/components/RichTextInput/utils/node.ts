// 节点操作相关的工具函数
import { _regex } from './constants';
import type { CustomNode } from '../types';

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
 * 获取变量列表
 */
export const getVariables = (content: string) => {
  const variables: string[] = [];
  const matches = content.matchAll(_regex);
  for (const match of matches) {
    if (match[1]) {
      variables.push(match[1].trim());
    }
  }
  return variables;
};

/**
 * 获取已更改节点的数据
 */
export const getChangedNodesData = (currentNodes: CustomNode[], cacheNodes: CustomNode[]) => {
  const changedNodes = currentNodes.filter((currentNode) => {
    const cacheNode = cacheNodes.find((node) => node._key === currentNode._key);
    return cacheNode && currentNode._extra !== cacheNode._extra;
  });

  return {
    keys: changedNodes.map((node) => node._key),
    datas: changedNodes.map((node) => node._extra),
  };
};

/**
 * 获取新增节点的数据
 */
export const getAddedNodesData = (currentNodes: CustomNode[], cacheNodes: CustomNode[]) => {
  const addedNodes = currentNodes.filter((currentNode) => !cacheNodes.find((node) => node._key === currentNode._key));

  return {
    keys: addedNodes.map((node) => node._key),
    datas: addedNodes.map((node) => node._extra),
  };
};

/**
 * 获取被删除节点的数据
 */
export const getRemovedNodesData = (removedNodes: CustomNode[]) => {
  return {
    keys: removedNodes.map((node) => node._key),
    datas: removedNodes.map((node) => node._extra),
  };
};
