import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  RouteObject,
} from 'react-router-dom';
import loadable, { LoadableComponent } from '@loadable/component';
import routeList from './allRoutes';
import { RouteConfig } from './allRoutes';
import React from 'react';
import { Accesses, useAccess } from '@/permissions';

export * from './utils';

// 动态加载页面组件
const loadComponent = (
  path: string,
  parentPath: string = '',
): LoadableComponent<any> => {
  const pagePath = path.replace(/:(\w+)/g, '[$1]');
  const pageUrl = `${parentPath}${pagePath}`;

  return loadable(() =>
    import(/* webpackPrefetch: true */ `../pages${pageUrl}`).catch((_e) => {
      console.error(`Error loading component at: ../pages${pagePath}`);
      return import('../pages/404');
    }),
  );
};

// 权限检查方法
const checkPermission = (
  accessInstance: ReturnType<typeof useAccess>,
  access: keyof Accesses,
) => {
  const permission = accessInstance[access];
  const hasPermission =
    typeof permission === 'function' ? permission() : permission;
  if (!hasPermission) {
    throw new Error('No permission to access this page');
    // 或者重定向到其他页面
    // return redirect('/no-permission');
  }
  return true;
};

// 递归生成路由
const generateRoutes = (
  routes: RouteConfig[],
  parentPath: string = '',
): RouteObject[] =>
  routes.map((route) => {
    const { path, redirect, children, access } = route;
    if (redirect) {
      return {
        path,
        element: <Navigate to={redirect} />,
      };
    }

    const fullPath = `${parentPath}${path}`;

    return {
      path: fullPath,
      element: React.createElement(loadComponent(path, parentPath)),
      loader: async () => {
        const accessInstance = useAccess();
        if (!access) return null;
        await checkPermission(accessInstance, access);
        return null;
      },
      children: children
        ? generateRoutes(children, fullPath === '/' ? '' : fullPath)
        : undefined,
    };
  });

const routes = generateRoutes(routeList);
const browserRouter = createBrowserRouter(routes, {
  basename: process.env.PUBLIC_PATH,
});

const AppRouter: React.FC = () => {
  return <RouterProvider router={browserRouter} />;
};

export default AppRouter;
