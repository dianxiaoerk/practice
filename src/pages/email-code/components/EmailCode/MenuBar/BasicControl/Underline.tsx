import { FC } from 'react';
import { UnderlineOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { CommonBarProps } from '@/pages/email-code/components/EmailCode/MenuBar/type';

export const Underline: FC<CommonBarProps> = ({ editor, editorState }) => {
  const handleUnderlineToggle = () => {
    if (!editor) return;

    // 检查是否选中了按钮
    if (editor.isActive('customButton')) {
      // 如果选中了按钮，切换按钮的下划线属性
      const currentAttrs = editor.getAttributes('customButton');
      const newUnderlineState = !currentAttrs.underline;
      editor.chain().updateButton({ underline: newUnderlineState }).run();
    } else {
      // 否则使用正常的下划线切换
      editor.chain().focus().toggleUnderline().run();
    }
  };

  // 获取实际的下划线状态（如果选中按钮就显示按钮的下划线状态）
  const getActualUnderlineState = () => {
    if (editor && editor.isActive('customButton')) {
      const buttonAttrs = editor.getAttributes('customButton');
      return buttonAttrs.underline || false;
    }
    return editorState.isUnderline;
  };

  return (
    <ToolbarButton
      onClick={handleUnderlineToggle}
      disabled={!editorState.canUnderline}
      active={getActualUnderlineState()}
      title={'下划线'}
      Icon={UnderlineOutlined}
    />
  );
};
