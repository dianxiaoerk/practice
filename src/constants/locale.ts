import dayjs from 'dayjs';

/** 支持的语言枚举 */
export enum LocaleEnum {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US',
  JA_JP = 'ja-JP',
  KO_KR = 'ko-KR',
  ZH_TW = 'zh-TW',
}

/** 语言配置接口 */
export interface LocaleConfig {
  name: string;
  locale: LocaleEnum;
  messages: string;
  icon: string;
  translateCode: string;
  /** Unicode 字符范围，用于语言检测 */
  unicodeRanges: Array<[number, number]>;
  /** 字符宽度配置 */
  widthRanges: Array<{
    ranges: Array<[number, number]>;
    width: number;
  }>;
  /** antd 配置 */
  antd: {
    locale: any; // antd 语言包
    dayjs: string; // dayjs 语言代码
  };
}

// 动态导入 antd 语言包
const loadAntdLocale = (locale: LocaleEnum) => {
  const localeMap = {
    [LocaleEnum.ZH_CN]: require('antd/es/locale/zh_CN').default,
    [LocaleEnum.EN_US]: require('antd/es/locale/en_US').default,
    [LocaleEnum.JA_JP]: require('antd/es/locale/ja_JP').default,
    [LocaleEnum.KO_KR]: require('antd/es/locale/ko_KR').default,
    [LocaleEnum.ZH_TW]: require('antd/es/locale/zh_TW').default,
  };
  return localeMap[locale];
};

// 动态加载 dayjs 语言包
const loadDayjsLocale = (locale: string) => {
  const localeMap: Record<string, () => void> = {
    'zh-cn': () => require('dayjs/locale/zh-cn'),
    en: () => require('dayjs/locale/en'),
    ja: () => require('dayjs/locale/ja'),
    ko: () => require('dayjs/locale/ko'),
    'zh-tw': () => require('dayjs/locale/zh-tw'),
  };
  localeMap[locale]?.();
};

/** 语言配置映射 */
export const LOCALE_CONFIG: Record<LocaleEnum, LocaleConfig> = {
  [LocaleEnum.ZH_CN]: {
    name: '简体中文',
    locale: LocaleEnum.ZH_CN,
    messages: 'zh-CN',
    icon: '🇨🇳',
    translateCode: 'zh',
    unicodeRanges: [[0x4e00, 0x9fff]],
    widthRanges: [
      {
        ranges: [
          [0x4e00, 0x9fff],
          [0xff00, 0xffef],
        ],
        width: 2.2,
      },
    ],
    antd: {
      locale: loadAntdLocale(LocaleEnum.ZH_CN),
      dayjs: 'zh-cn',
    },
  },
  [LocaleEnum.EN_US]: {
    name: 'English',
    locale: LocaleEnum.EN_US,
    messages: 'en-US',
    icon: '🇺🇸',
    translateCode: 'en',
    unicodeRanges: [
      [0x0041, 0x005a],
      [0x0061, 0x007a],
    ],
    widthRanges: [
      {
        ranges: [[0x0000, 0x007f]],
        width: 1.1,
      },
    ],
    antd: {
      locale: loadAntdLocale(LocaleEnum.EN_US),
      dayjs: 'en',
    },
  },
  [LocaleEnum.JA_JP]: {
    name: '日本語',
    locale: LocaleEnum.JA_JP,
    messages: 'ja-JP',
    icon: '🇯🇵',
    translateCode: 'jp',
    unicodeRanges: [
      [0x3040, 0x309f], // 平假名
      [0x30a0, 0x30ff], // 片假名
      [0x4e00, 0x9fff], // 汉字
    ],
    widthRanges: [
      {
        ranges: [
          [0x3040, 0x309f], // 平假名
          [0x30a0, 0x30ff], // 片假名
          [0x4e00, 0x9fff], // 汉字
          [0xff00, 0xffef], // 全角字符
        ],
        width: 2.2,
      },
    ],
    antd: {
      locale: loadAntdLocale(LocaleEnum.JA_JP),
      dayjs: 'ja',
    },
  },
  [LocaleEnum.KO_KR]: {
    name: '한국어',
    locale: LocaleEnum.KO_KR,
    messages: 'ko-KR',
    icon: '🇰🇷',
    translateCode: 'kor',
    unicodeRanges: [
      [0xac00, 0xd7a3], // 谚文
      [0x1100, 0x11ff], // 谚文字母
    ],
    widthRanges: [
      {
        ranges: [
          [0xac00, 0xd7a3], // 谚文
          [0x1100, 0x11ff], // 谚文字母
          [0xff00, 0xffef], // 全角字符
        ],
        width: 2.2,
      },
    ],
    antd: {
      locale: loadAntdLocale(LocaleEnum.KO_KR),
      dayjs: 'ko',
    },
  },
  [LocaleEnum.ZH_TW]: {
    name: '繁體中文',
    locale: LocaleEnum.ZH_TW,
    messages: 'zh-TW',
    icon: '🇹🇼',
    translateCode: 'cht',
    unicodeRanges: [
      [0x4e00, 0x9fff], // CJK统一汉字
    ],
    widthRanges: [
      {
        ranges: [
          [0x4e00, 0x9fff], // CJK统一汉字
          [0xff00, 0xffef], // 全角字符
        ],
        width: 2.2,
      },
    ],
    antd: {
      locale: loadAntdLocale(LocaleEnum.ZH_TW),
      dayjs: 'zh-tw',
    },
  },
};

/** 默认语言 */
export const DEFAULT_LOCALE = LocaleEnum.ZH_CN;

// 支持的语言列表
export const SUPPORTED_LOCALES = Object.values(LOCALE_CONFIG);

// 定义语言包类型
export interface LocaleMessages {
  [key: string]: string;
}

export type LocaleModules = Record<LocaleEnum, LocaleMessages>;

// 设置当前语言
export const setLocale = (locale: LocaleEnum) => {
  localStorage.setItem('locale', locale);
  // 加载并设置 dayjs 语言
  const dayjsLocale = LOCALE_CONFIG[locale].antd.dayjs;
  loadDayjsLocale(dayjsLocale);
  dayjs.locale(dayjsLocale);
};

// 获取当前语言并初始化
export const getLocale = (): LocaleEnum => {
  const locale = localStorage.getItem('locale') as LocaleEnum;
  if (locale && Object.values(LocaleEnum).includes(locale)) {
    // 加载当前语言的 dayjs 配置
    const dayjsLocale = LOCALE_CONFIG[locale].antd.dayjs;
    loadDayjsLocale(dayjsLocale);
    dayjs.locale(dayjsLocale);
    return locale;
  }

  // 获取浏览器语言
  const browserLang = navigator.language.toLowerCase();
  const defaultLang = Object.entries(LOCALE_CONFIG).find(([, config]) => browserLang.startsWith(config.locale.toLowerCase()))?.[0] as LocaleEnum;

  if (defaultLang) {
    setLocale(defaultLang);
    return defaultLang;
  }

  // 使用默认语言
  setLocale(DEFAULT_LOCALE);
  return DEFAULT_LOCALE;
};
