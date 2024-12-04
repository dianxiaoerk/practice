import { memo } from 'react';
import { Accesses, useCheckPermissions } from '.';
import { Navigate } from 'react-router-dom';
import { FCWithChildren } from '@/types';

interface WithPermissionProps {
  // 支持单个权限或权限数组
  access: keyof Accesses | (keyof Accesses)[] | undefined;
  // 权限不足时的跳转路径，不传则返回 null
  navigatePath?: string;
}

// 统一校验权限
export const WithPermission: FCWithChildren<WithPermissionProps> = memo(({ children, access, navigatePath }) => {
  const checkPermissions = useCheckPermissions();

  // 如果没有权限要求，直接显示内容
  if (!access) return children;

  // 检查权限
  const hasPermission = checkPermissions(access);

  if (!hasPermission) {
    return navigatePath ? <Navigate to={navigatePath} /> : null;
  }

  return children;
});
