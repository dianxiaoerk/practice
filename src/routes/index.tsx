import { createBrowserRouter, Navigate, RouterProvider, RouteObject } from 'react-router-dom';
import loadable, { LoadableComponent } from '@loadable/component';
import routeList from './allRoutes';
import { RouteConfig } from './allRoutes';
import React from 'react';
import { WithPermission } from '@/permissions/WithPermission';
import { ROUTES } from '@/constants';

export * from './utils';

// 动态加载页面组件
const loadComponent = (path: string, parentPath: string = ''): LoadableComponent<any> => {
  const pagePath = path.replace(/:(\w+)/g, '[$1]');
  const pageUrl = `${parentPath}${pagePath}`;

  return loadable(() =>
    import(/* webpackPrefetch: true */ `../pages${pageUrl}`).catch((_e) => {
      console.error(`Error loading component at: ../pages${pagePath}`);
      return import('../pages/404');
    }),
  );
};

// 递归生成路由
const generateRoutes = (routes: RouteConfig[], parentPath: string = ''): RouteObject[] =>
  routes.map((route) => {
    const { path, redirect, children, access } = route;
    if (redirect) {
      return {
        path,
        element: <Navigate to={redirect} />,
      };
    }

    const fullPath = `${parentPath}${path}`;
    const Component = React.createElement(loadComponent(path, parentPath));

    return {
      path: fullPath,
      element: (
        <WithPermission access={access} navigatePath={ROUTES.FORBIDDEN}>
          {Component}
        </WithPermission>
      ),
      children: children ? generateRoutes(children, fullPath === '/' ? '' : fullPath) : undefined,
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
