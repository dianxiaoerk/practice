export { default as STYLES_VARIABLES } from '@/styles/variables.less';
// 路由常量
export const ROUTES = {
  FORBIDDEN: '/forbidden',
} as const;

export enum TimeType {
  DAY = 'DAY',
  MONTH = 'MONTH',
  YEAR = 'YEAR',
  WEEK = 'WEEK',
}
