// 常量定义

/** 默认展示的参数名称值 - 存于额外参数里面 - 用于编辑回显数据 */
export const _nameKey = '_nameKey';

/** 变量包裹模板 - 默认的形式 {{}} */
export const VARIABLE_TEMPLATE = {
  prefix: '{{',
  suffix: '}}',
} as const;

/** 包裹的格式正则 */
export const _regex = new RegExp(`${VARIABLE_TEMPLATE.prefix}([^}]+)${VARIABLE_TEMPLATE.suffix}`, 'g');

/** 获取完整的变量模板 */
export const getFullTemplate = (value: string) => `${VARIABLE_TEMPLATE.prefix}${value}${VARIABLE_TEMPLATE.suffix}`;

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
