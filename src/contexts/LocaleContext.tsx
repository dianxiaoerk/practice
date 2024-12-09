import React, { createContext, useContext, useState, useCallback } from 'react';
import { LocaleEnum } from '@/constants/locale';
import { i18n } from '@/utils/i18n';

interface LocaleContextType {
  locale: LocaleEnum;
  setLocale: (locale: LocaleEnum) => Promise<void>;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};

interface LocaleContextProviderProps {
  children: React.ReactNode;
  initialLocale: LocaleEnum;
}

export const LocaleContextProvider: React.FC<LocaleContextProviderProps> = ({ children, initialLocale }) => {
  const [locale, setLocaleState] = useState<LocaleEnum>(initialLocale);

  const setLocale = useCallback(async (newLocale: LocaleEnum) => {
    await i18n.init(newLocale);
    setLocaleState(newLocale);
  }, []);

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
};
