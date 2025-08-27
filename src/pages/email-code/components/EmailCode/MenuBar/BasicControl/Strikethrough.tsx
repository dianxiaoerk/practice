import { FC } from 'react';
import { StrikethroughOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { useEmailCodeContext } from '../../emailCodeContext';

export const Strikethrough: FC = () => {
  const { editor, editorState } = useEmailCodeContext();

  return (
    <ToolbarButton
      onClick={() => editor.chain().focus().toggleStrike().run()}
      disabled={!editorState.canStrike}
      active={editorState.isStrike}
      title={'删除线'}
      Icon={StrikethroughOutlined}
    />
  );
};
