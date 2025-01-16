// 常量定义

/** 默认展示的参数名称值 - 存于额外参数里面 - 用于编辑回显数据 */
export const _nameKey = '_nameKey';

/** 包裹的格式 {{}} */
export const _regex = /{{([^}]+)}}/g;

/** 自定义节点类型 */
export const CUSTOM_NODE_TYPES = {
  PARAM_ITEM: 'PARAM_ITEM',
} as const;

/** 更新模式 */
export enum UpdateMode {
  /** 添加 */
  ADD = 'ADD',
  /** 删除 */
  DEL = 'DELETE',
}
