import { FC } from 'react';
import { ItalicOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { useEmailCodeContext } from '../../emailCodeContext';

export const Italic: FC = () => {
  const { editor, editorState } = useEmailCodeContext();

  return (
    <ToolbarButton
      onClick={() => editor.chain().focus().toggleItalic().run()}
      disabled={!editorState.canItalic}
      active={editorState.isItalic}
      title={'斜体'}
      Icon={ItalicOutlined}
    />
  );
};
