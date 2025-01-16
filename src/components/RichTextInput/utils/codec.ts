// 编解码相关的工具函数
/**
 * 加密数据
 */
export const encodeExtraData = (data: any): string => {
  return btoa(encodeURIComponent(JSON.stringify(data)));
};

/**
 * 解密数据
 */
export const decodeExtraData = (encodedData: string): any => {
  return JSON.parse(decodeURIComponent(atob(encodedData)));
};
