import { FC } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { BoldOutlined } from '@ant-design/icons';
import { CommonBarProps } from '../type';

export const Bold: FC<CommonBarProps> = ({ editor, editorState }) => {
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
