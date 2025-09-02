import { EditorConfig } from './configs';
import { createContext, useContext } from 'react';

export interface ParamsDescription {
  [key: string]: {
    [propKey: string]: any;
  };
}

export type EmailCodeContextValue = EditorConfig;

export const EmailCodeContext = createContext<EmailCodeContextValue>({} as EmailCodeContextValue);

export const useEmailCodeContext = () => {
  return useContext(EmailCodeContext);
};
