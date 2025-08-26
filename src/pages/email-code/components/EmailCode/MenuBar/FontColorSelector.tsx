import { FC, useState } from 'react';
import { useTextColor } from './configs';
import { CommonBarProps } from './type';
import { CommonColorSelector } from './CommonColorSelector';
import styles from './index.less';

type FontColorSelectorProps = CommonBarProps;

export const FontColorSelector: FC<FontColorSelectorProps> = ({ editor }) => {
  const { currentColor, setTextColor } = useTextColor(editor);
  const [open, setOpen] = useState(false);

  const handleColorChange = (color: string) => {
    setTextColor(color);
  };

  const handleClearColor = () => {
    setTextColor('');
  };

  const icon = (
    <div className={styles.colorBarWrapper}>
      <span className={styles.colorBarText}>A</span>
      <span className={styles.colorBar} style={{ background: currentColor || '#000000', bottom: 3 }}></span>
    </div>
  );

  return (
    <CommonColorSelector
      currentColor={currentColor}
      onColorChange={handleColorChange}
      onClearColor={handleClearColor}
      title="字体颜色"
      customColorLabel="自定义字体颜色"
      clearButtonLabel="清除字体颜色"
      icon={icon}
      open={open}
      onOpenChange={setOpen}
    />
  );
};
