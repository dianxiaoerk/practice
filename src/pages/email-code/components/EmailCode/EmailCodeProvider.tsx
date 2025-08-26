import { FC, ReactNode } from 'react';
import { useGetEmailCodeEditorConfigs } from './configs';
import { EmailCodeContext } from './emailCodeContext';

type EmailCodeProviderProps = {
  children: ReactNode;
};

export const EmailCodeProvider: FC<EmailCodeProviderProps> = ({ children }) => {
  const { editor, editorState } = useGetEmailCodeEditorConfigs();

  return <EmailCodeContext.Provider value={{ editor, editorState }}>{children}</EmailCodeContext.Provider>;
};
