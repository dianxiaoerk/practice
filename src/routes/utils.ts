import routeList from './allRoutes';
import { RouteConfig } from './allRoutes';
import _ from 'lodash';
import { NavigateFunction, useNavigate } from 'react-router-dom';
export * from 'react-router-dom';

export const getMainRouteMenu = (): RouteConfig[] => {
  const mainRoute = _.find(routeList, { path: '/' });
  return mainRoute?.children || [];
};

interface RouteFunctions {
  navigate: NavigateFunction;
}
export const useRouteFunc = (): RouteFunctions => {
  const navigate = useNavigate();

  return {
    navigate,
  };
};
