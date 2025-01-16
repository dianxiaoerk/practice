import { EditorContent } from '@tiptap/react';
import classNames from 'classnames';
import { memo } from 'react';
import { LineMode } from '../../types';
import styles from './index.less';

interface EditorContentProps {
  editor: any;
  lineMode: LineMode;
  height?: number;
}

export const EditorContentWrapper = memo(({ editor, lineMode, height }: EditorContentProps) => (
  <div>
    <EditorContent
      editor={editor}
      className={classNames(styles.tiptapEditor, {
        [styles.single as string]: lineMode === LineMode.SINGLE,
      })}
      style={{ height }}
    />
  </div>
));
