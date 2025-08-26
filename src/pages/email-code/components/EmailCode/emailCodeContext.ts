import { EditorConfig } from './configs';
import { createContext, useContext } from 'react';

type EmailCodeContextValue = EditorConfig & {};

export const EmailCodeContext = createContext<EmailCodeContextValue>({} as EmailCodeContextValue);

export const useEmailCodeContext = () => {
  return useContext(EmailCodeContext);
};
