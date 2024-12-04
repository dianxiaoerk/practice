import { IntlShape, createIntl, createIntlCache } from 'react-intl';
import { localeConfig, getLocale } from '@/locales';

class I18nManager {
  private static instance: I18nManager;
  private intl: IntlShape;

  private constructor() {
    // 创建一个默认的 intl 实例
    const defaultLocale = getLocale();
    const cache = createIntlCache();
    this.intl = createIntl(
      {
        locale: defaultLocale,
        messages: localeConfig[defaultLocale],
      },
      cache,
    );
  }

  public static getInstance(): I18nManager {
    if (!I18nManager.instance) {
      I18nManager.instance = new I18nManager();
    }
    return I18nManager.instance;
  }

  public setIntl(intl: IntlShape) {
    this.intl = intl;
  }

  public formatMessage(id: string, values?: Record<string, any>): string {
    try {
      return this.intl.formatMessage({ id }, values);
    } catch (error) {
      console.warn(`Missing translation for key: ${id}`);
      return id;
    }
  }

  public getIntl(): IntlShape {
    return this.intl;
  }
}

export const i18n = I18nManager.getInstance();

// 导出一个类型安全的工具函数
export function formatMessage(id: string, values?: Record<string, any>): string {
  return i18n.formatMessage(id, values);
}
