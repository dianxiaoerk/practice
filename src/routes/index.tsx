import { createBrowserRouter, Navigate, RouterProvider, RouteObject } from 'react-router-dom';
import React, { Suspense } from 'react';
import routes from './configs';
import { RouteConfig } from './types/route.types';
import { AuthGuard } from './guards/auth.guard';
import LoadingRoute from './components/LoadingRoute';
import { generatePath, normalizeRoutePath } from './utils';

// 动态加载页面组件
const loadComponent = (path: string, parentPath: string = '') => {
  const fullPath = generatePath(parentPath, path);
  const pagePath = normalizeRoutePath(fullPath);

  return React.lazy(() =>
    import(`../pages/${pagePath}`).catch(() => {
      console.error(`Failed to load component for path: ${pagePath}`);
      return import('../pages/404');
    }),
  );
};

// 生成路由配置
const generateRoutes = (routeConfigs: RouteConfig[], parentPath: string = ''): RouteObject[] => {
  return routeConfigs.map((route) => {
    const { path, redirect, children, access } = route;
    const fullPath = generatePath(parentPath, path);

    // 处理重定向
    if (redirect) {
      return {
        path: fullPath,
        element: <Navigate to={redirect} replace />,
      };
    }

    // 加载组件
    const Component = loadComponent(path, parentPath);

    return {
      path: fullPath,
      element: (
        <AuthGuard access={access}>
          <Suspense fallback={<LoadingRoute />}>
            <Component />
          </Suspense>
        </AuthGuard>
      ),
      ...(children && { children: generateRoutes(children, fullPath) }),
    };
  });
};

const browserRoutes = generateRoutes(routes);
const browserRouter = createBrowserRouter(browserRoutes, {
  basename: process.env.PUBLIC_PATH,
});

const AppRouter = () => {
  return <RouterProvider router={browserRouter} />;
};

// 导出路由相关的工具函数
export * from './utils';
// 导出路由相关的 hooks
export * from './hooks/useRouteMeta';
// 导出路由相关的类型
export * from './types/route.types';
// 导出路由配置
export { routes };
// 导出路由组件
export default AppRouter;
