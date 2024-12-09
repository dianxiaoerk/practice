import React, { useMemo } from 'react';
import { PermissionCheckMode, useCheckPermissions, Accesses } from '.';
import { FCWithChildren } from '@/types';
import { useRequest } from 'ahooks';
import { BasePermissionParams } from './types';
import { Spin } from '@antd';
import stableStringify from 'fast-json-stable-stringify';

interface AccessControlProps {
  /** 需要的权限 */
  access: keyof Accesses | (keyof Accesses)[];
  /** 权限检查模式 */
  mode?: PermissionCheckMode;
  /**
   * 无权限时的回退处理
   * - 如果需要渲染内容，返回 ReactNode
   * - 如果只是执行操作（如跳转），返回 void
   */
  fallback?: () => React.ReactNode | void;
  /** 有权限时想执行的回调 */
  onAuthorized?: () => void;
  /** 权限检查的参数 */
  params?: BasePermissionParams;
  /** 是否显示加载效果 */
  showLoading?: boolean;
  /** 自定义加载组件 */
  loadingComponent?: React.ReactNode;
}

/**
 * 权限控制组件
 * @example
 * ```tsx
 * // 渲染无权限提示
 * <AccessControl
 *   access="user.edit"
 *   fallback={() => <NoPermissionTip />}
 * >
 *   <UserEditor />
 * </AccessControl>
 *
 * // 无权限时跳转
 * <AccessControl
 *   access="user.manage"
 *   fallback={() => navigate('/login')}
 * >
 *   <AdminPanel />
 * </AccessControl>
 * ```
 */
export const AccessControl: FCWithChildren<AccessControlProps> = ({
  access,
  mode = PermissionCheckMode.ALL,
  fallback,
  onAuthorized,
  children,
  params,
  showLoading = true,
  loadingComponent,
}) => {
  const checkPermissions = useCheckPermissions();

  // 使用 fast-json-stable-stringify 序列化参数
  const serializedParams = useMemo(() => (params ? stableStringify(params) : ''), [params]);

  const cacheKey = useMemo(
    () => `access-control-${Array.isArray(access) ? access.join(',') : access}-${mode}-${serializedParams}`,
    [access, mode, serializedParams],
  );

  const { data: hasPermission, loading: isChecking } = useRequest(
    async () => {
      const result = await checkPermissions(access, mode, params);
      if (result) {
        onAuthorized?.();
      }
      return result;
    },
    {
      refreshDeps: [access, mode, serializedParams],
      cacheKey,
    },
  );

  if (isChecking && showLoading) {
    return loadingComponent || <Spin />;
  }

  if (!hasPermission) {
    const fallbackResult = fallback?.();
    return fallbackResult || null;
  }

  return <>{children}</>;
};

export default AccessControl;
