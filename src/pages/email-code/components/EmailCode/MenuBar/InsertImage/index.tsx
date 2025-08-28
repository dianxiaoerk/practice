import { FC, ReactNode } from 'react';
import { ToolbarButton } from '../ToolbarButton';
import { Image } from 'lucide-react';
import { useEmailCodeContext } from '../../emailCodeContext';

type InsertImageProps = {
  children?: ReactNode;
};

export const InsertImage: FC<InsertImageProps> = ({ children }) => {
  const { editor } = useEmailCodeContext();
  // 图片插入功能
  const insertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const src = e.target?.result as string;
          editor?.chain().focus().setImage({ src }).run();
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  if (children) {
    return <span onClick={insertImage}>{children}</span>;
  }

  return <ToolbarButton onClick={insertImage} title={'插入图片'} Icon={Image} />;
};
