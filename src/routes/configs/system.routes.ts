import { RouteConfig } from '../types/route.types';

export const systemRoutes: RouteConfig[] = [
  {
    id: '404',
    name: '404',
    path: '/404',
    description: '404',
    meta: {
      hideInMenu: true,
    },
  },
  {
    id: 'forbidden',
    path: '/forbidden',
    description: 'forbidden',
    meta: {
      hideInMenu: true,
    },
  },
  {
    id: '*',
    path: '*',
    redirect: '/404',
    meta: {
      hideInMenu: true,
    },
  },
];
