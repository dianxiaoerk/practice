import { createIntl, createIntlCache } from 'react-intl';
import type { IntlShape } from 'react-intl';
import { getLocale, LocaleEnum, setLocale as setLocaleInStorage } from '@/constants/locale';

type MessageLoader = (locale: LocaleEnum) => Promise<Record<string, string>>;

class I18nManager {
  private static instance: I18nManager;
  private messages: Record<LocaleEnum, Record<string, string>> = {} as Record<LocaleEnum, Record<string, string>>;
  private intlInstances: Record<LocaleEnum, IntlShape> = {} as Record<LocaleEnum, IntlShape>;
  private cache = createIntlCache();
  private currentLocale: LocaleEnum;
  private messageLoader: MessageLoader;
  private loadingPromises: Map<LocaleEnum, Promise<void>> = new Map();

  private constructor() {
    this.currentLocale = getLocale();
    this.messageLoader = this.defaultMessageLoader;
  }

  public static getInstance(): I18nManager {
    if (!I18nManager.instance) {
      I18nManager.instance = new I18nManager();
    }
    return I18nManager.instance;
  }

  private async defaultMessageLoader(locale: LocaleEnum): Promise<Record<string, string>> {
    try {
      return (await import(`@/locales/${locale}.ts`)).default;
    } catch (error) {
      console.error(`Failed to load messages for locale ${locale}:`, error);
      return {};
    }
  }

  public setMessageLoader(loader: MessageLoader): void {
    this.messageLoader = loader;
  }

  public async init(locale: LocaleEnum): Promise<void> {
    await this.ensureLocaleLoaded(locale);
    this.currentLocale = locale;
  }

  private async ensureLocaleLoaded(locale: LocaleEnum): Promise<void> {
    // 如果已经在加载中，返回现有的 Promise
    if (this.loadingPromises.has(locale)) {
      return this.loadingPromises.get(locale)!;
    }

    // 如果已经加载完成，直接返回
    if (this.messages[locale]) {
      return Promise.resolve();
    }

    // 创建新的加载 Promise
    const loadingPromise = (async () => {
      try {
        const messages = await this.messageLoader(locale);
        this.messages[locale] = messages;
        this.createIntlInstance(locale);
      } finally {
        this.loadingPromises.delete(locale);
      }
    })();

    this.loadingPromises.set(locale, loadingPromise);
    return loadingPromise;
  }

  public getMessages(locale: LocaleEnum): Record<string, string> {
    return this.messages[locale] || {};
  }

  public formatMessage(id: string, values?: Record<string, any>): string | JSX.Element {
    const intl = this.getIntlInstance(this.currentLocale);
    try {
      return intl.formatMessage({ id }, values);
    } catch (error) {
      console.error(`Failed to format message with id: ${id}`, error);
      return id;
    }
  }

  private getIntlInstance(locale: LocaleEnum): IntlShape {
    if (!this.intlInstances[locale]) {
      this.createIntlInstance(locale);
    }
    return this.intlInstances[locale];
  }

  private createIntlInstance(locale: LocaleEnum): void {
    const messages = this.messages[locale] || {};
    this.intlInstances[locale] = createIntl(
      {
        locale,
        messages,
      },
      this.cache,
    );
  }

  public getCurrentLocale(): LocaleEnum {
    return this.currentLocale;
  }

  public async setLocale(locale: LocaleEnum): Promise<void> {
    if (locale === this.currentLocale) {
      return;
    }

    await this.init(locale);
    setLocaleInStorage(locale);
  }

  public async preloadLocales(locales: LocaleEnum[]): Promise<void> {
    await Promise.all(locales.map((locale) => this.ensureLocaleLoaded(locale)));
  }

  public clearCache(): void {
    this.intlInstances = {} as Record<LocaleEnum, IntlShape>;
    this.messages = {} as Record<LocaleEnum, Record<string, string>>;
    this.loadingPromises.clear();
  }
}

export const i18n = I18nManager.getInstance();

export function formatMessage(id: string, values?: Record<string, any>): string | JSX.Element {
  return i18n.formatMessage(id, values);
}
