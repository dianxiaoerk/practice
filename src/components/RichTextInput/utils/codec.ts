// 编解码相关的工具函数

import { withErrorHandling } from './errorHandler';

/**
 * 加密数据
 */
export const encodeExtraData = withErrorHandling((data: Record<string, any>): string => {
  return btoa(encodeURIComponent(JSON.stringify(data)));
}, '数据加密失败');

/**
 * 解密数据
 */
export const decodeExtraData = withErrorHandling((encodedData: string): Record<string, any> => {
  return JSON.parse(decodeURIComponent(atob(encodedData)));
}, '数据解密失败');
