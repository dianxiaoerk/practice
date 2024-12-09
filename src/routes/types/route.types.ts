import { Accesses } from '@/permissions';
import { FC } from 'react';

/**
 * 路由元信息接口
 * @interface RouteMeta
 */
export interface RouteMeta {
  /**
   * 路由菜单图标
   * 可以是字符串（使用antd内置图标）或自定义React组件
   */
  icon?: string | FC;
  /** 面包屑文本 */
  breadcrumb?: string;
  /** 是否在菜单中隐藏 */
  hideInMenu?: boolean;
  /** 其他自定义元信息 */
  [key: string]: any;
}

/**
 * 路由配置接口
 * @interface RouteConfig
 */
export interface RouteConfig {
  /** 路由唯一标识 */
  id: string;
  /** 路由路径 */
  path: string;
  /** 路由名称（可用于导航菜单显示） */
  name?: string;
  /** 重定向路径 */
  redirect?: string;
  /** 路由描述 */
  description?: string;
  /** 子路由配置 */
  children?: RouteConfig[];
  /** 访问权限控制 */
  access?: keyof Accesses;
  /** 路由元信息 */
  meta?: RouteMeta;
}
