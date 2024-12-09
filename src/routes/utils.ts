import { NavigateFunction, useNavigate, useSearchParams, useParams, Params, createSearchParams } from 'react-router-dom';
import routes from './configs';
import { RouteConfig } from './types/route.types';
import _ from 'lodash';
import { useMemo } from 'react';

/**
 * 获取主路由菜单列表
 * @returns {RouteConfig[]} 过滤掉隐藏菜单后的路由配置数组
 */
export const getMainRouteMenu = (): RouteConfig[] => {
  const mainRoute = _.find(routes, { path: '/' });
  return mainRoute?.children?.filter((route) => !route.meta?.hideInMenu) || [];
};

/**
 * 获取指定路径的父级路由
 * @param {string} path - 当前路由路径
 * @returns {RouteConfig | null} 父级路由配置或null
 */
export const getParentRoute = _.memoize((path: string): RouteConfig | null => {
  const findParent = (routeList: RouteConfig[], parentPath: string = ''): RouteConfig | null => {
    return (
      _.find(routeList, (route) => {
        const fullPath = parentPath === '/' ? route.path : `${parentPath}${route.path}`;

        if (route.children) {
          const hasDirectChild = _.some(route.children, (child) => {
            const childFullPath = fullPath === '/' ? child.path : `${fullPath}${child.path}`;
            return childFullPath === path;
          });

          if (hasDirectChild) {
            return true;
          }

          const nestedParent = findParent(route.children, fullPath);
          return nestedParent !== null;
        }
        return false;
      }) || null
    );
  };

  return findParent(routes);
});

/**
 * 生成完整的路由路径
 */
export const generatePath = _.memoize(
  (parentPath: string, childPath: string): string => {
    if (childPath.startsWith('/')) {
      return childPath;
    }

    const normalizedParent = _.trimEnd(parentPath, '/') + '/';
    const normalizedChild = _.trimStart(childPath, '/');

    return normalizedParent + normalizedChild;
  },
  (parentPath, childPath) => `${parentPath}:${childPath}`,
);

/**
 * 将路由路径转换为文件路径
 */
export const normalizeRoutePath = _.memoize((path: string): string => {
  if (path === '/') return '';

  return _(path)
    .chain()
    .trimStart('/')
    .split('/')
    .filter(Boolean)
    .map((segment) => (segment.includes(':') ? `[${segment.slice(1).replace('?', '')}]` : segment))
    .join('/')
    .value();
});

/** 将对象转换为URL查询字符串 */
export const stringifyQuery = _.memoize(
  (query?: Record<string, any>): URLSearchParams => {
    if (!query) return new URLSearchParams();

    const flattenedQuery = _(query)
      .omitBy(_.isNil)
      .mapValues((value) => (_.isObject(value) ? JSON.stringify(value) : String(value)))
      .value();

    return createSearchParams(flattenedQuery);
  },
  (query) => JSON.stringify(query),
);

/**
 * 路由导航函数接口
 * @interface RouteFunctions
 */
interface RouteFunctions {
  /** 原生导航函数 */
  navigate: NavigateFunction;
  /** 返回上一页 */
  goBack: () => void;
  /** 导航到指定路径 */
  goTo: (path: string, query?: Record<string, any>) => void;
  /** 获取所有路由参数 */
  getQuery: () => Record<string, any>;
  /** 获取指定查询参数 */
  getQueryValue: (key: string) => string | string[] | undefined | null;
  /** 获取动态路由参数 */
  getParams: () => Params<string>;
}

/**
 * 路由导航Hook
 */
export const useRouteFunc = (): RouteFunctions => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const params = useParams();

  const parseQueryParams = useMemo(
    () =>
      _.memoize(() => {
        const result: Record<string, any> = {};
        searchParams.forEach((value, key) => {
          try {
            result[key] = JSON.parse(value);
          } catch {
            result[key] = value;
          }
        });
        return result;
      }),
    [searchParams],
  );

  const getQueryValue = useMemo(
    () =>
      _.memoize((key: string) => {
        const values = searchParams.getAll(key);
        if (values.length === 0) return null;

        const parsedValues = _.map(values, (value) => {
          try {
            return JSON.parse(value);
          } catch {
            return value;
          }
        });

        return values.length === 1 ? parsedValues[0] : parsedValues;
      }),
    [searchParams],
  );

  return useMemo(
    () => ({
      navigate,
      goBack: () => navigate(-1),
      goTo: (path: string, query?: Record<string, any>) => {
        navigate({
          pathname: path,
          search: query ? stringifyQuery(query).toString() : '',
        });
      },
      getQuery: parseQueryParams,
      getQueryValue,
      getParams: () => params,
    }),
    [navigate, params, parseQueryParams, getQueryValue],
  );
};
