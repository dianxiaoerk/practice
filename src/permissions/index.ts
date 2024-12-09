import { useRouteFunc } from '@/routes';
import { useMemo } from 'react';
import { permissionRules } from './permission.config';
import type { Accesses, BasePermissionParams, PermissionRule } from './types';
import { PermissionCheckMode } from './types';
import _ from 'lodash';
import { Permissions } from './allPermissions';
import { permissionConfig } from './config';

const DEFAULT_CACHE_CONFIG = permissionConfig.cache;

/**
 * 权限缓存项接口
 */
interface CacheItem {
  result: boolean;
  timestamp: number;
  params: string;
}

/**
 * 权限缓存管理类
 * 用于缓存异步权限检查的结果，提升性能
 */
class PermissionCache {
  private cache = new Map<string, CacheItem>();

  private generateKey(accessKey: string, params: any): string {
    return `${accessKey}:${JSON.stringify(params)}`;
  }

  private isAsyncCondition(condition: any): boolean {
    return condition?.constructor?.name === 'AsyncFunction' || condition?.toString().includes('Promise');
  }

  get(rule: PermissionRule, params: any): boolean | null {
    if (!rule.condition || !this.isAsyncCondition(rule.condition)) {
      return null;
    }

    const config = {
      ...DEFAULT_CACHE_CONFIG,
      ...rule.cache,
    };

    if (!config.enabled) return null;

    const key = this.generateKey(rule.permission, params);
    const cached = this.cache.get(key);

    if (!cached) return null;

    const ttl = config.ttl * 1000;
    if (Date.now() - cached.timestamp > ttl) {
      this.cache.delete(key);
      return null;
    }

    if (cached.params !== JSON.stringify(params)) {
      return null;
    }

    return cached.result;
  }

  set(rule: PermissionRule, params: any, result: boolean): void {
    if (!rule.condition || !this.isAsyncCondition(rule.condition)) {
      return;
    }

    const config = {
      ...DEFAULT_CACHE_CONFIG,
      ...rule.cache,
    };

    if (!config.enabled) return;

    const key = this.generateKey(rule.permission, params);
    this.cache.set(key, {
      result,
      timestamp: Date.now(),
      params: JSON.stringify(params),
    });
  }

  /**
   * 清除所有缓存
   */
  clear(): void {
    this.cache.clear();
  }
}

/** 全局权限缓存实例 */
const permissionCache = new PermissionCache();

/**
 * 权限访问 hook
 */
export const useAccess = () => {
  const { getQuery, getParams } = useRouteFunc();
  // 模拟用户权限数据
  // TODO: 这里应该从后端 API 获取实际的用户权限
  const permissions = [Permissions.HOME_VIEW, Permissions.TEST_VIEW];
  const isAdmin = false;

  /**
   * 检查用户是否拥有指定权限
   */
  const hasPermission = useMemo(
    () =>
      (permission: Permissions): boolean => {
        if (isAdmin) return true;
        return permissions.includes(permission);
      },
    [],
  );

  /**
   * 检查权限规则
   */
  const checkRule = useMemo(
    () =>
      _.memoize(
        async (rule: PermissionRule, params?: BasePermissionParams): Promise<boolean> => {
          // 首先检查基础权限
          if (!hasPermission(rule.permission)) {
            return false;
          }

          const { condition } = rule;

          // 如果没有额外条件，只要有权限就通过
          if (!condition) {
            return true;
          }

          // 处理布尔条件
          if (typeof condition === 'boolean') {
            return condition;
          }

          // 处理函数条件
          if (typeof condition === 'function') {
            const result = condition({
              query: getQuery(),
              params: getParams(),
              ...params,
            });
            return result instanceof Promise ? await result : result;
          }

          return false;
        },
        (rule, params) => `${rule.permission}:${JSON.stringify(params)}`,
      ),
    [getQuery, getParams, hasPermission],
  );

  return useMemo(() => {
    const access: Accesses = {} as Accesses;

    Object.entries(permissionRules).forEach(([key, rule]) => {
      access[key as keyof Accesses] = async (params?: BasePermissionParams) => {
        // 检查缓存
        const cachedResult = permissionCache.get(rule, params);
        if (cachedResult !== null) {
          return cachedResult;
        }

        // 执行权限检查
        const result = await checkRule(rule, params);

        // 缓存结果
        permissionCache.set(rule, params, result);

        return result;
      };
    });

    return access;
  }, [checkRule]);
};

/**
 * 权限检查 hook
 */
export const useCheckPermissions = () => {
  const accessInstance = useAccess();

  const checkSinglePermission = async (accessKey: keyof Accesses, params?: BasePermissionParams) => {
    const permission = accessInstance[accessKey];
    if (!permission) return false;
    const result = permission(params);
    return result instanceof Promise ? await result : result;
  };

  return async (access: keyof Accesses | (keyof Accesses)[], mode: PermissionCheckMode = PermissionCheckMode.ALL, params?: BasePermissionParams) => {
    if (!access) return true;
    if (Array.isArray(access)) {
      const results = await Promise.all(access.map((key) => checkSinglePermission(key, params)));
      return mode === PermissionCheckMode.ALL ? results.every(Boolean) : results.some(Boolean);
    }
    return checkSinglePermission(access, params);
  };
};

export * from './types';
export * from './permission.config';
export { AccessControl } from './AccessControl';
export { permissionCache };
