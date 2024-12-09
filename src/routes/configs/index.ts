import { RouteConfig } from '../types/route.types';
import { mainRoutes } from './main.routes';
import { systemRoutes } from './system.routes';

const routes: RouteConfig[] = [
  {
    id: '/',
    path: '/',
    name: '/',
    children: mainRoutes,
  },
  ...systemRoutes,
];

export default routes;
