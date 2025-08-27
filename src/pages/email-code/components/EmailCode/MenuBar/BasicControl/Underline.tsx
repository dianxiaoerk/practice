import { FC } from 'react';
import { UnderlineOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { useEmailCodeContext } from '../../emailCodeContext';

export const Underline: FC = () => {
  const { editor, editorState } = useEmailCodeContext();

  return (
    <ToolbarButton
      onClick={() => editor.chain().focus().toggleUnderline().run()}
      disabled={!editorState.canUnderline}
      active={editorState.isUnderline}
      title={'下划线'}
      Icon={UnderlineOutlined}
    />
  );
};
