import { memo } from 'react';
import { EditorContentWrapper } from './components/EditorContent';
import { RichTextErrorBoundary } from './components/ErrorBoundary';
import { useRichTextEditor } from './hooks/useEditor';
import type { RichTextInputProps } from './types';
import _ from 'lodash';

export const RichTextInput = memo(({ ...props }: RichTextInputProps) => {
  const { editor } = useRichTextEditor(props);

  if (!editor) {
    return null;
  }

  const editorProps = _.omit(props, ['onChange', 'value', 'onRichTextChange', 'onParamClick', 'extraDataName', 'autofocus', 'placeholder']);
  return (
    <RichTextErrorBoundary>
      <EditorContentWrapper editor={editor} {...editorProps} />
    </RichTextErrorBoundary>
  );
});
