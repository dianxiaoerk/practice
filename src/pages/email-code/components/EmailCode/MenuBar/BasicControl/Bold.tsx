import { FC } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { BoldOutlined } from '@ant-design/icons';
import { useEmailCodeContext } from '../../emailCodeContext';

export const Bold: FC = () => {
  const { editor, editorState } = useEmailCodeContext();
  return (
    <ToolbarButton
      onClick={() => editor.chain().focus().toggleBold().run()}
      disabled={!editorState.canBold}
      active={editorState.isBold}
      title={'加粗'}
      Icon={BoldOutlined}
    />
  );
};
