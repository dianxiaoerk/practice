import { IntlProvider } from 'react-intl';
import { LocaleEnum, getLocale, setLocale } from '@/constants/locale';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface LocaleContextType {
  locale: LocaleEnum;
  setLocale: (locale: LocaleEnum) => void;
}

export const LocaleContext = createContext<LocaleContextType>({
  locale: LocaleEnum.ZH_CN,
  setLocale: () => {},
});

interface LocaleProviderProps {
  children: React.ReactNode;
}

// 缓存语言包对象
const messagesCache: Record<LocaleEnum, Record<string, string>> = {} as Record<LocaleEnum, Record<string, string>>;

// 异步加载语言包
const loadMessages = async (locale: LocaleEnum) => {
  if (messagesCache[locale]) {
    return messagesCache[locale];
  }
  try {
    const messages = (await import(`@/locales/${locale}.ts`)).default;
    messagesCache[locale] = messages;
    return messages;
  } catch (error) {
    console.error(`加载语言包失败: ${locale}:`, error);
    return {};
  }
};

export const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const [locale, setLocaleState] = useState<LocaleEnum>(LocaleEnum.ZH_CN);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<Record<string, string>>({});

  // 初始化语言
  useEffect(() => {
    const initialLocale = getLocale();
    setLocaleState(initialLocale);
    loadMessages(initialLocale).then((initialMessages) => {
      setMessages(initialMessages);
      setLoading(false);
    });
  }, []);

  const handleSetLocale = useCallback((newLocale: LocaleEnum) => {
    setLocale(newLocale);
    loadMessages(newLocale).then((newMessages) => {
      setMessages(newMessages);
      setLocaleState(newLocale);
    });
  }, []);

  if (loading) {
    // 加载中返回 null
    return null;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale: handleSetLocale }}>
      <IntlProvider messages={messages} locale={locale} defaultLocale={LocaleEnum.ZH_CN}>
        {children}
      </IntlProvider>
    </LocaleContext.Provider>
  );
};

// 使用语言的 Hook
export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale 必须在 LocaleProvider 内使用');
  }
  return context;
};
