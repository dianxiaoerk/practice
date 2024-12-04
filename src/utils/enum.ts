/**
 * 枚举值类型
 */
export type EnumValue = string | number;

/**
 * 枚举类型
 */
export type EnumType = Record<string, EnumValue>;

/**
 * 选项接口
 */
export interface Option<T> {
  value: T;
  label: string;
}

import { formatMessage } from './i18n';
import { TimeType } from '@/constants';

/**
 * 选项接口
 */
export interface EnumOption {
  label: string;
  value: string;
}

// 缓存存储
const optionsCache = new Map<string, Map<string, EnumOption[]>>();

/**
 * 获取枚举所有值的数组
 * @param enumObj - 枚举对象
 * @returns 枚举值数组
 */
export function getEnumValues<E extends Record<keyof E, EnumValue>>(enumObj: E): E[keyof E][] {
  return Object.values(enumObj);
}

/**
 * 获取枚举所有键的数组
 * @param enumObj - 枚举对象
 * @returns 枚举键数组
 */
export function getEnumKeys<E extends Record<keyof E, EnumValue>>(enumObj: E): (keyof E)[] {
  return Object.keys(enumObj) as (keyof E)[];
}

/**
 * 获取枚举键值对数组
 * @param enumObj - 枚举对象
 * @returns 键值对数组
 */
export function getEnumEntries<E extends Record<keyof E, EnumValue>>(enumObj: E): [keyof E, E[keyof E]][] {
  return Object.entries(enumObj) as [keyof E, E[keyof E]][];
}

/**
 * 根据枚举值获取枚举键
 * @param enumObj - 枚举对象
 * @param value - 枚举值
 * @returns 枚举键
 */
export function getEnumKeyByValue<E extends Record<keyof E, EnumValue>>(enumObj: E, value: E[keyof E]): keyof E | undefined {
  return getEnumEntries(enumObj).find(([_, val]) => val === value)?.[0];
}

/**
 * 检查值是否为枚举的有效值
 * @param enumObj - 枚举对象
 * @param value - 要检查的值
 * @returns 是否为有效的枚举值
 */
export function isValidEnumValue<E extends Record<keyof E, EnumValue>>(enumObj: E, value: unknown): value is E[keyof E] {
  return getEnumValues(enumObj).includes(value as E[keyof E]);
}

/**
 * 清除指定枚举的缓存
 * @param enumObj - 枚举对象
 * @param prefix - 国际化键前缀
 */
export function clearEnumOptionsCache<E extends Record<string, string>>(enumObj: E, prefix?: string) {
  if (prefix) {
    optionsCache.delete(prefix);
  } else {
    optionsCache.clear();
  }
}

/**
 * 获取带国际化标签的选项数组（带缓存）
 * @param enumObj - 枚举对象
 * @param prefix - 国际化键前缀，例如 'TIME.TYPE'
 * @returns 选项数组
 */
export function getEnumOptions<E extends Record<string, string>>(enumObj: E, prefix: string): EnumOption[] {
  // 生成缓存键
  const cacheKey = Object.values(enumObj).join(',');
  // 检查缓存
  let prefixCache = optionsCache.get(prefix);
  if (!prefixCache) {
    prefixCache = new Map();
    optionsCache.set(prefix, prefixCache);
  }

  let cachedOptions = prefixCache.get(cacheKey);
  if (cachedOptions) {
    return cachedOptions;
  }

  // 如果没有缓存，创建新的选项数组
  const values = Object.values(enumObj);
  const options = values.map((value) => ({
    label: formatMessage(`${prefix}.${value}`),
    value,
  }));

  // 存入缓存
  prefixCache.set(cacheKey, options);

  return options;
}

/**
 * 获取带标签的选项数组
 * @param enumObj - 枚举对象
 * @returns 选项数组
 */
export function getTimeTypeOptions(enumObj: typeof TimeType): EnumOption[] {
  return getEnumOptions(enumObj, 'TIME.TYPE');
}
