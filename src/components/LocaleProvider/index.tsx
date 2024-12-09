import React, { useEffect, useState, useCallback } from 'react';
import { IntlProvider } from 'react-intl';
import { i18n } from '@/utils/i18n';
import { getLocale, LocaleEnum } from '@/constants/locale';
import LocaleSwitch from '../LocaleSwitch';

interface LocaleProviderProps {
  children: React.ReactNode;
}

const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const [locale, setLocaleState] = useState<LocaleEnum>(getLocale());
  const [isLoading, setIsLoading] = useState(true);
  const [messages, setMessages] = useState<Record<string, string>>({});

  const setLocale = useCallback(async (newLocale: LocaleEnum) => {
    setIsLoading(true);
    try {
      await i18n.setLocale(newLocale);
      setMessages(i18n.getMessages(newLocale));
      setLocaleState(newLocale);
    } catch (error) {
      console.error('Failed to set locale:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initI18n = async () => {
      try {
        await i18n.init(locale);
        setMessages(i18n.getMessages(locale));
      } catch (error) {
        console.error('Failed to initialize i18n:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initI18n();
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <IntlProvider messages={messages} locale={locale}>
      <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 1000 }}>
        <LocaleSwitch value={locale} onChange={setLocale} />
      </div>
      {children}
    </IntlProvider>
  );
};

export default LocaleProvider;
