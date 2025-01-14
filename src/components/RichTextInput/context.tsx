import React, { createContext, useContext, useState, useMemo } from 'react';
import { RichTextInputInstance } from '@/components/RichTextInput';

export type RichTextAction = 'link' | 'param';

export type RichTextData = {
  type: RichTextAction;
  name?: string;
  content?: string;
  extraData?: Record<string, any>;
  updateAttributes?: (data: Record<string, any>) => void;
};

type RichTextContextType = {
  actionData: RichTextData | null;
  setActionData: (data: RichTextData | null) => void;
  activeEditor: RichTextInputInstance | null;
  setActiveEditor: (editor: RichTextInputInstance | null) => void;
};

const RichTextContext = createContext<RichTextContextType | null>(null);

/**
 * 富文本编辑器上下文提供者
 */
export const RichTextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [actionData, setActionData] = useState<RichTextData | null>(null);
  const [activeEditor, setActiveEditor] = useState<RichTextInputInstance | null>(null);

  const contextValue = useMemo(
    () => ({
      actionData,
      setActionData,
      activeEditor,
      setActiveEditor,
    }),
    [actionData, activeEditor],
  );

  return <RichTextContext.Provider value={contextValue}>{children}</RichTextContext.Provider>;
};

/**
 * 富文本编辑器上下文Hook
 */
export const useRichText = () => {
  const context = useContext(RichTextContext);
  if (!context) {
    throw new Error('useRichText must be used within a RichTextProvider');
  }
  return context;
};
