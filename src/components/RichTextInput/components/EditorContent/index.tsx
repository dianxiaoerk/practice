import { EditorContent } from '@tiptap/react';
import classNames from 'classnames';
import { memo } from 'react';
import { EditorContentProps, LineMode } from '../../types';
import styles from './index.less';

export const EditorContentWrapper = memo(
  ({ editor, lineMode = LineMode.SINGLE, height, className, style, readonly, ...props }: EditorContentProps) => {
    const editorHeight = lineMode === LineMode.MULTI ? (height ?? 100) : 32;
    return (
      <div>
        <EditorContent
          {...props}
          editor={editor}
          className={classNames(
            styles.tiptapEditor,
            {
              [styles.single as string]: lineMode === LineMode.SINGLE,
              [styles.readonly as string]: readonly,
            },
            className,
          )}
          style={{ height: editorHeight, ...style }}
        />
      </div>
    );
  },
);
