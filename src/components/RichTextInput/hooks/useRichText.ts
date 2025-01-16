import { useContext } from 'react';
import { RichTextContext } from '../context';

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
