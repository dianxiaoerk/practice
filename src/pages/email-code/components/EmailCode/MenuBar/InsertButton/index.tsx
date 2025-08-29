import { FC, ReactNode } from 'react';
import { useEmailCodeContext } from '../../emailCodeContext';

export interface InsertButtonProps {
  children?: ReactNode;
}

export const InsertButton: FC<InsertButtonProps> = ({ children }) => {
  const { editor } = useEmailCodeContext();

  const handleInsertButton = () => {
    if (!editor) return;

    // 使用自定义命令插入按钮
    editor
      .chain()
      .focus()
      .insertButton({
        text: '按钮',
        width: 120,
        height: 40,
        backgroundColor: '#1890ff',
        backgroundImage: '',
        backgroundType: 'color',
        color: '#ffffff',
        borderRadius: 4,
        href: '',
        fontSize: 14,
        underline: false,
        strikethrough: false,
      })
      .run();
  };

  if (children) {
    return (
      <div onClick={handleInsertButton} style={{ cursor: 'pointer' }}>
        {children}
      </div>
    );
  }

  return <button onClick={handleInsertButton}>插入按钮</button>;
};
