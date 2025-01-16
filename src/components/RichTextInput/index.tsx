import React, { memo } from 'react';
import { EditorContentWrapper } from './components/EditorContent';
import { RichTextErrorBoundary } from './components/ErrorBoundary';
import { useRichTextEditor } from './hooks/useEditor';
import type { RichTextInputProps } from './types';
import { LineMode } from './types';
export * from './hooks';
export * from './context';
export * from './utils';

export const RichTextInput = memo(({ lineMode = LineMode.SINGLE, height, ...props }: RichTextInputProps) => {
  const { editor } = useRichTextEditor(props);

  if (!editor) {
    return null;
  }

  return (
    <RichTextErrorBoundary>
      <EditorContentWrapper editor={editor} lineMode={lineMode} height={height} />
    </RichTextErrorBoundary>
  );
});

export type { RichTextInputProps, RichTextInputInstance } from './types';
export { LineMode } from './types';
