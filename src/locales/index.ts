import enUS from './en-US';
import zhCN from './zh-CN';

export const localeConfig = {
  'en-US': enUS,
  'zh-CN': zhCN,
};

export type LocaleType = keyof typeof localeConfig;

export const LOCALE_KEY = 'locale';

// 获取当前语言
export const getLocale = (): LocaleType => {
  const locale = localStorage.getItem(LOCALE_KEY);
  if (locale && Object.keys(localeConfig).includes(locale)) {
    return locale as LocaleType;
  }

  // 如果没有设置语言，根据浏览器语言设置默认语言
  const browserLang = navigator.language;
  const defaultLang = browserLang.includes('zh') ? 'zh-CN' : 'en-US';
  localStorage.setItem(LOCALE_KEY, defaultLang);

  return defaultLang as LocaleType;
};
