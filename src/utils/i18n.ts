import { IntlShape } from 'react-intl';
import { LocaleEnum, LocaleMessages } from '../constants/locale';

export default class I18nManager {
  private static instance: I18nManager;
  private messages: Record<LocaleEnum, LocaleMessages> = {} as Record<LocaleEnum, LocaleMessages>;
  private intl: IntlShape | null = null;
  private loadingPromises: Partial<Record<LocaleEnum, Promise<LocaleMessages>>> = {};

  private constructor() {
    // 私有构造函数
  }

  public static getInstance(): I18nManager {
    if (!I18nManager.instance) {
      I18nManager.instance = new I18nManager();
    }
    return I18nManager.instance;
  }

  private async loadLocaleModule(locale: LocaleEnum): Promise<LocaleMessages> {
    if (this.messages[locale]) {
      return this.messages[locale];
    }

    if (this.loadingPromises[locale]) {
      return this.loadingPromises[locale]!;
    }

    this.loadingPromises[locale] = (async () => {
      try {
        const messages = await import(
          /* webpackChunkName: "locale-[request]" */
          `../locales/${locale}.ts`
        );
        this.messages[locale] = messages.default;
        return messages.default;
      } catch (error) {
        console.warn(`Failed to load locale ${locale}:`, error);
        this.messages[locale] = {};
        return {};
      } finally {
        delete this.loadingPromises[locale];
      }
    })();

    return this.loadingPromises[locale]!;
  }

  private preloadOtherLocales(currentLocale: LocaleEnum): void {
    // 在后台预加载其他语言包
    Object.values(LocaleEnum)
      .filter((locale) => locale !== currentLocale)
      .forEach((locale) => {
        // 使用 requestIdleCallback 在浏览器空闲时加载
        if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
          (window as any).requestIdleCallback(() => {
            this.loadLocaleModule(locale).catch(() => {
              // 忽略预加载错误
            });
          });
        } else {
          // 如果不支持 requestIdleCallback，使用 setTimeout
          setTimeout(() => {
            this.loadLocaleModule(locale).catch(() => {
              // 忽略预加载错误
            });
          }, 1000); // 延迟1秒后开始预加载
        }
      });
  }

  public async init(initialLocale: LocaleEnum = LocaleEnum.ZH_CN): Promise<void> {
    // 先加载当前语言包
    await this.loadLocaleModule(initialLocale);
    // 后台预加载其他语言包
    this.preloadOtherLocales(initialLocale);
  }

  public getMessages(locale: LocaleEnum): LocaleMessages {
    // 由于已经预加载，这里可以同步返回
    return this.messages[locale] || {};
  }

  public setIntl(intl: IntlShape): void {
    this.intl = intl;
  }

  public formatMessage(id: string, values?: Record<string, any>): string {
    if (!this.intl) {
      console.warn('IntlShape not set. Please ensure LocaleProvider is mounted.');
      return id;
    }
    return this.intl.formatMessage({ id }, values);
  }
}

// 导出单例实例
export const i18n = I18nManager.getInstance();

// 导出一个类型安全的工具函数
export function formatMessage(id: string, values?: Record<string, any>): string {
  return i18n.formatMessage(id, values);
}
