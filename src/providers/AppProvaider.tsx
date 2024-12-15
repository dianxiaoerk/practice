import { FC } from 'react';
import LocaleSwitch from '../components/LocaleSwitch';

type AppProviderProps = {
  children: React.ReactNode;
};

export const AppProvider: FC<AppProviderProps> = ({ children }) => {
  return (
    <>
      <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 1000 }}>
        <LocaleSwitch />
      </div>
      {children}
    </>
  );
};
