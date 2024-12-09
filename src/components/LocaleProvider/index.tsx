import React from 'react';
import { IntlProvider } from 'react-intl';
import { i18n } from '@/utils/i18n';
import { getLocale } from '@/constants/locale';

interface LocaleProviderProps {
  children: React.ReactNode;
}

const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const locale = getLocale();
  const messages = i18n.getMessages(locale);

  return (
    <IntlProvider messages={messages} locale={locale}>
      {children}
    </IntlProvider>
  );
};

export default LocaleProvider;
