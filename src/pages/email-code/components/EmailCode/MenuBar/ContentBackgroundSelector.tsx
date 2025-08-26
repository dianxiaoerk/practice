import { FC, useState } from 'react';
import { useContentBackgroundColor } from './configs';
import { CommonBarProps } from './type';
import { PaintBucket } from 'lucide-react';
import { CommonColorSelector } from './CommonColorSelector';
import styles from './index.less';

type ContentBackgroundSelectorProps = CommonBarProps;

export const ContentBackgroundSelector: FC<ContentBackgroundSelectorProps> = ({ editor }) => {
  const { currentBackgroundColor, setBackgroundColor } = useContentBackgroundColor(editor);
  const [open, setOpen] = useState(false);

  const handleColorChange = (color: string) => {
    setBackgroundColor(color);
  };

  const handleClearColor = () => {
    setBackgroundColor('');
  };

  const icon = (
    <div className={styles.colorBarWrapper}>
      <PaintBucket size={14} />
      <span className={styles.colorBar} style={{ background: currentBackgroundColor || '#000000' }}></span>
    </div>
  );

  return (
    <CommonColorSelector
      currentColor={currentBackgroundColor}
      onColorChange={handleColorChange}
      onClearColor={handleClearColor}
      title="内容背景颜色"
      customColorLabel="自定义内容背景色"
      clearButtonLabel="清除背景色"
      icon={icon}
      open={open}
      onOpenChange={setOpen}
    />
  );
};
