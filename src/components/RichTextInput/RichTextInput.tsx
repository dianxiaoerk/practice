import { memo } from 'react';
import { EditorContentWrapper } from './components/EditorContent';
import { RichTextErrorBoundary } from './components/ErrorBoundary';
import { useRichTextEditor } from './hooks/useEditor';
import type { RichTextInputProps } from './types';
import { LineMode } from './types';

export const RichTextInput = memo(
  ({ lineMode = LineMode.SINGLE, height, readonly, placeholder, autofocus, maxLength, ...props }: RichTextInputProps) => {
    const { editor } = useRichTextEditor({
      ...props,
    });

    if (!editor) {
      return null;
    }

    return (
      <RichTextErrorBoundary>
        <EditorContentWrapper
          editor={editor}
          lineMode={lineMode}
          height={height}
          readonly={readonly}
          placeholder={placeholder}
          autofocus={autofocus}
          maxLength={maxLength}
        />
      </RichTextErrorBoundary>
    );
  },
);
