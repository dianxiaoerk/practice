import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { Accesses, useCheckPermissions } from '@/permissions';
import LoadingRoute from '../components/LoadingRoute';
import { useRequest } from 'ahooks';

/**
 * 路由守卫组件Props接口
 * @interface AuthGuardProps
 */
interface AuthGuardProps {
  /** 需要的权限 */
  access?: keyof Accesses;
  /** 子组件 */
  children: React.ReactNode;
}

/**
 * 路由守卫组件
 * 用于控制路由访问权限，未授权时重定向到禁止访问页面
 * @param {AuthGuardProps} props - 组件属性
 * @returns {React.ReactElement} 渲染内容
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({ access, children }) => {
  const location = useLocation();
  const checkPermissions = useCheckPermissions();

  const { data: hasPermission, loading } = useRequest(
    async () => {
      if (!access) return true;
      return checkPermissions(access);
    },
    {
      refreshDeps: [access],
    },
  );

  if (loading) {
    return <LoadingRoute />;
  }

  if (!hasPermission) {
    return <Navigate to={ROUTES.FORBIDDEN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
