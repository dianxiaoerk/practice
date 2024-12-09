/** 权限异步请求缓存配置 */
export interface PermissionCacheConfig {
  /** 缓存时间（秒） */
  ttl: number;
  /** 是否启用缓存 */
  enabled: boolean;
}

export const permissionConfig = {
  cache: {
    /** 缓存时间（秒） */
    ttl: 60, // 缓存1分钟
    /** 是否启用缓存 */
    enabled: true, // 启用缓存
  },
};
