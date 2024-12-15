import React from 'react';
import { LocaleProvider } from './LocalProvider';
import { AppProvider } from './AppProvaider';
import { AntdProvider } from './AntdProvider';

export * from './AntdProvider';

interface RootProviderProps {
  children: React.ReactNode;
}

export const RootProvider: React.FC<RootProviderProps> = ({ children }) => {
  return (
    <LocaleProvider>
      <AntdProvider>
        <AppProvider>{children}</AppProvider>
      </AntdProvider>
    </LocaleProvider>
  );
};
