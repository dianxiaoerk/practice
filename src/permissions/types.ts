import { Permissions } from './allPermissions';
import type { PermissionCacheConfig } from './config';

/**
 * 权限检查模式
 */
export enum PermissionCheckMode {
  /** 满足所有权限 */
  ALL = 'all',
  /** 满足任一权限 */
  ANY = 'any',
}

/** 权限缓存配置类型 */
export type CacheConfig = Partial<PermissionCacheConfig>;

/**
 * 权限规则参数的基础类型
 */
export interface BasePermissionParams {
  /** 用户ID */
  userId?: string | number;
  /** 当前路由 */
  route?: string;
  /** 当前时间 */
  timestamp?: number;
  /** 其他自定义参数 */
  [key: string]: any;
}

/** 同步条件函数类型 */
export type SyncCondition = (params: BasePermissionParams) => boolean;

/** 异步条件函数类型 */
export type AsyncCondition = (params: BasePermissionParams) => Promise<boolean>;

/**
 * 权限规则定义
 */
export interface PermissionRule {
  /** 权限标识，如果是组合权限，可以为空 */
  permission?: Permissions;
  /** 权限名称 */
  name?: string;
  /** 权限描述 */
  description?: string;
  /** 权限条件 */
  condition?: SyncCondition | AsyncCondition;
  /** 缓存配置 */
  cache?: CacheConfig;
  /** 组合权限配置 */
  combine?: {
    /** 权限列表 */
    permissions: string[];
    /** 检查模式：满足所有或满足任一，默认为 ALL */
    mode?: PermissionCheckMode;
  };
}

/**
 * 权限规则配置类型
 */
export type PermissionRules = Record<string, PermissionRule>;

/**
 * 权限检查函数类型
 */
export type PermissionCheckFunction = (params?: BasePermissionParams) => boolean | Promise<boolean>;

/**
 * 权限检查结果类型
 * key: 权限键名
 * value: 权限检查函数，返回布尔值或布尔值的 Promise
 */
export type Accesses = Record<keyof PermissionRules, PermissionCheckFunction>;
