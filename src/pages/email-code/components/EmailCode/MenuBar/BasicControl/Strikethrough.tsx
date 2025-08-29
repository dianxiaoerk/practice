import { FC } from 'react';
import { StrikethroughOutlined } from '@ant-design/icons';
import { ToolbarButton } from '../ToolbarButton';
import { useEmailCodeContext } from '../../emailCodeContext';

export const Strikethrough: FC = () => {
  const { editor, editorState } = useEmailCodeContext();

  const handleStrikethroughToggle = () => {
    if (!editor) return;

    // 检查是否选中了按钮
    if (editor.isActive('customButton')) {
      // 如果选中了按钮，切换按钮的删除线属性
      const currentAttrs = editor.getAttributes('customButton');
      const newStrikethroughState = !currentAttrs.strikethrough;
      editor.chain().updateButton({ strikethrough: newStrikethroughState }).run();
    } else {
      // 否则使用正常的删除线切换
      editor.chain().focus().toggleStrike().run();
    }
  };

  // 获取实际的删除线状态（如果选中按钮就显示按钮的删除线状态）
  const getActualStrikethroughState = () => {
    if (editor && editor.isActive('customButton')) {
      const buttonAttrs = editor.getAttributes('customButton');
      return buttonAttrs.strikethrough || false;
    }
    return editorState.isStrike;
  };

  return (
    <ToolbarButton
      onClick={handleStrikethroughToggle}
      disabled={!editorState.canStrike}
      active={getActualStrikethroughState()}
      title={'删除线'}
      Icon={StrikethroughOutlined}
    />
  );
};
