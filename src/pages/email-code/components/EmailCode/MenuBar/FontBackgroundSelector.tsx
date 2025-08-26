import { FC, useState } from 'react';
import { useBackgroundColor } from './configs';
import { CommonBarProps } from './type';
import { Pen } from 'lucide-react';
import { CommonColorSelector } from './CommonColorSelector';
import styles from './index.less';

type FontBackgroundSelectorProps = CommonBarProps;

export const FontBackgroundSelector: FC<FontBackgroundSelectorProps> = ({ editor }) => {
  const { currentBackgroundColor, setBackgroundColor } = useBackgroundColor(editor);
  const [open, setOpen] = useState(false);

  const handleColorChange = (color: string) => {
    setBackgroundColor(color);
  };

  const handleClearColor = () => {
    setBackgroundColor('');
  };

  const icon = (
    <div className={styles.colorBarWrapper}>
      <Pen size={14} />
      <span className={styles.colorBar} style={{ background: currentBackgroundColor || '#000000' }}></span>
    </div>
  );

  return (
    <CommonColorSelector
      currentColor={currentBackgroundColor}
      onColorChange={handleColorChange}
      onClearColor={handleClearColor}
      title="字体背景颜色"
      customColorLabel="自定义字体背景色"
      clearButtonLabel="清除字体背景色"
      icon={icon}
      open={open}
      onOpenChange={setOpen}
    />
  );
};
