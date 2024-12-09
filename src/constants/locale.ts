/** 支持的语言枚举 */
export enum LocaleEnum {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US',
  // JA_JP = 'ja-JP',
  // KO_KR = 'ko-KR',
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
}

/** 语言配置映射 */
export const LOCALE_CONFIG: Record<LocaleEnum, LocaleConfig> = {
  [LocaleEnum.ZH_CN]: {
    name: '简体中文',
    locale: LocaleEnum.ZH_CN,
    messages: 'zh-CN',
    icon: '🇨🇳',
    translateCode: 'zh',
    unicodeRanges: [[0x4e00, 0x9fff]], // CJK统一汉字
    widthRanges: [
      {
        ranges: [
          [0x4e00, 0x9fff], // CJK统一汉字
          [0xff00, 0xffef], // 全角字符
        ],
        width: 2.2,
      },
    ],
  },
  [LocaleEnum.EN_US]: {
    name: 'English',
    locale: LocaleEnum.EN_US,
    messages: 'en-US',
    icon: '🇺🇸',
    translateCode: 'en',
    unicodeRanges: [
      [0x0041, 0x005a], // 大写英文字母
      [0x0061, 0x007a], // 小写英文字母
    ],
    widthRanges: [
      {
        ranges: [
          [0x0000, 0x007f], // ASCII字符
        ],
        width: 1.1,
      },
    ],
  },
  // [LocaleEnum.JA_JP]: {
  //   name: '日本語',
  //   locale: LocaleEnum.JA_JP,
  //   messages: 'ja-JP',
  //   icon: '🇯🇵',
  //   translateCode: 'jp',
  //   unicodeRanges: [], // 已移除日文检测
  //   widthRanges: [
  //     {
  //       ranges: [
  //         [0x3040, 0x309f], // 平假名
  //         [0x30a0, 0x30ff], // 片假名
  //         [0xff00, 0xffef], // 全角字符
  //       ],
  //       width: 2.2,
  //     },
  //   ],
  // },
  // [LocaleEnum.KO_KR]: {
  //   name: '한국어',
  //   locale: LocaleEnum.KO_KR,
  //   messages: 'ko-KR',
  //   icon: '🇰🇷',
  //   translateCode: 'kor',
  //   unicodeRanges: [[0xac00, 0xd7a3]], // 韩文
  //   widthRanges: [
  //     {
  //       ranges: [
  //         [0xac00, 0xd7a3], // 韩文
  //         [0xff00, 0xffef], // 全角字符
  //       ],
  //       width: 2.2,
  //     },
  //   ],
  // },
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

// 获取当前语言
export const getLocale = (): LocaleEnum => {
  const locale = localStorage.getItem('locale');
  if (locale && Object.values(LocaleEnum).includes(locale as LocaleEnum)) {
    return locale as LocaleEnum;
  }

  // 获取浏览器语言
  const browserLang = navigator.language.toLowerCase();
  const defaultLang = Object.entries(LOCALE_CONFIG).find(([, config]) => browserLang.startsWith(config.locale.toLowerCase()))?.[0];

  if (defaultLang && defaultLang in LocaleEnum) {
    setLocale(defaultLang as LocaleEnum);
    return defaultLang as LocaleEnum;
  }

  // 如果都没有，使用默认语言
  return DEFAULT_LOCALE;
};

// 设置当前语言
export const setLocale = (locale: LocaleEnum) => {
  localStorage.setItem('locale', locale);
};
