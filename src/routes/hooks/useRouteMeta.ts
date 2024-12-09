import { useMemo } from 'react';
import { useLocation, matchPath } from 'react-router-dom';
import routes from '../configs';
import { RouteConfig } from '../types/route.types';
import _ from 'lodash';
import stableStringify from 'fast-json-stable-stringify';

/**
 * 路由元信息Hook
 * @returns {Object} 路由元信息相关的工具函数
 */
export const useRouteMeta = () => {
  const location = useLocation();

  /**
   * 根据路径查找路由配置
   * @param {string} path - 要查找的路径
   * @param {RouteConfig[]} routeList - 要搜索的路由配置列表
   * @returns {RouteConfig | null} 匹配的路由配置或null
   */
  const findRouteByPath = useMemo(
    () =>
      _.memoize(
        (path: string, routeList: RouteConfig[] = routes): RouteConfig | null => {
          return (
            _.find(routeList, (route) => {
              if (matchPath(route.path, path)) {
                return true;
              }
              if (route.children) {
                const childRoute = findRouteByPath(path, route.children);
                return childRoute !== null;
              }
              return false;
            }) || null
          );
        },
        // 使用 stableStringify 处理复杂参数
        (path, routeList) => `${path}:${stableStringify(routeList)}`,
      ),
    [],
  );

  /**
   * 获取当前路由的面包屑
   * @returns {{ name: string; path: string }[]} 面包屑配置数组
   */
  const getBreadcrumbs = useMemo(() => {
    const paths = location.pathname.split('/').filter(Boolean);
    return _.map(paths, (_, index) => {
      const currentPath = `/${paths.slice(0, index + 1).join('/')}`;
      const route = findRouteByPath(currentPath);
      if (route?.meta?.breadcrumb) {
        return {
          name: route.meta.breadcrumb,
          path: currentPath,
        };
      }
      return null;
    }).filter((item): item is { name: string; path: string } => item !== null);
  }, [
    location.pathname,
    // 如果路由配置是动态的，这里也要监听它的变化
    stableStringify(routes),
  ]);

  // 获取当前路由配置
  const currentRoute = useMemo(() => findRouteByPath(location.pathname), [location.pathname, findRouteByPath]);

  return {
    currentRoute,
    getBreadcrumbs,
    findRouteByPath,
  };
};
