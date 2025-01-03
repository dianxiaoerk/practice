import React, { createContext, useContext, useState } from 'react';

export type RichTextData = {
  updateAttributes?: (data: Record<string, any>) => void;
  [key: string]: any;
};

type RichTextContextType = {
  actionData: RichTextData | null;
  setActionData: (data: RichTextData) => void;
};

const RichTextContext = createContext<RichTextContextType | null>(null);

export const RichTextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [actionData, setActionData] = useState<RichTextData | null>(null);

  return <RichTextContext.Provider value={{ actionData, setActionData }}>{children}</RichTextContext.Provider>;
};

export const useRichText = () => {
  const context = useContext(RichTextContext);
  if (!context) {
    throw new Error('useRichText must be used within a RichTextProvider');
  }
  return context;
};
