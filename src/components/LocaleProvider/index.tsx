import React, { useState, useEffect, useMemo } from 'react';
import { IntlProvider, useIntl } from 'react-intl';
import { localeConfig, getLocale, LocaleType, LOCALE_KEY } from '@/locales';
import { i18n } from '@/utils/i18n';

interface LocaleProviderProps {
  children: React.ReactNode;
}

const IntlWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const intl = useIntl();

  useEffect(() => {
    i18n.setIntl(intl);
  }, [intl]);

  return <>{children}</>;
};

const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const [locale, setLocale] = useState<LocaleType>(getLocale());

  const messages = useMemo(() => localeConfig[locale], [locale]);

  useEffect(() => {
    const handleStorageChange = () => {
      const newLocale = localStorage.getItem(LOCALE_KEY) as LocaleType;
      if (newLocale && newLocale !== locale) {
        setLocale(newLocale);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [locale]);

  return (
    <IntlProvider messages={messages} locale={locale}>
      <IntlWrapper>{children}</IntlWrapper>
    </IntlProvider>
  );
};

export default LocaleProvider;
