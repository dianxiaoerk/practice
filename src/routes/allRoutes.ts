import { Accesses } from '@/permissions';

// 定义路由配置类型
export interface RouteConfig {
  id: string; // 路由的唯一标识
  path: string; // 路由路径
  name?: string; // 路由名称（可选）
  redirect?: string; // 重定向路径（可选）
  description?: string; // 路由描述（可选）
  children?: RouteConfig[]; // 子路由列表（可选）
  access?: keyof Accesses; // 权限检查字段
}

export default [
  {
    id: '/',
    path: '/',
    name: '/',
    children: [
      {
        id: 'home',
        path: '/home',
        name: 'Home',
        // access: PERMISSIONS.HOME_VIEW,
        children: [
          {
            id: '测试',
            path: '/test',
            name: 'Test',
          },
        ],
      },
      {
        id: 'about',
        path: '/about',
        name: 'About',
        // access: PERMISSIONS.ABOUT_VIEW,
      },
    ],
  },
  {
    id: '404',
    name: '404',
    path: '/404',
    description: '404',
  },
  {
    id: 'forbidden',
    path: '/forbidden',
    description: 'forbidden',
  },
  {
    id: '*',
    path: '*',
    redirect: '/404',
  },
] as RouteConfig[];
