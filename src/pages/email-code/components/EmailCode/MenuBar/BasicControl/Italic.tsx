import { FC } from 'react';
import { ItalicOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { CommonBarProps } from '../type';

export const Italic: FC<CommonBarProps> = ({ editor, editorState }) => {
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
