import { FC, useState } from 'react';
import { Input, ColorPicker } from '@antd';
import type { Color } from 'antd/es/color-picker';
import styles from './index.less';

export interface CustomColorPickerProps {
  value?: string;
  onChange?: (color: string) => void;
  defaultValue?: string;
}

export const CustomColorPicker: FC<CustomColorPickerProps> = ({ value = '', onChange, defaultValue = '' }) => {
  const [currentColor, setCurrentColor] = useState(value || defaultValue);

  const handleColorChange = (color: Color, hex: string) => {
    const colorValue = hex || color.toHexString();
    setCurrentColor(colorValue);
    onChange?.(colorValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setCurrentColor(inputValue);
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    // 如果输入值不包含#，自动添加
    if (!inputValue.startsWith('#')) {
      inputValue = `#${inputValue}`;
    }

    // 验证是否为有效的十六进制颜色值
    if (/^#[0-9A-Fa-f]{6}$/.test(inputValue)) {
      setCurrentColor(inputValue);
      onChange?.(inputValue);
    } else {
      onChange?.(currentColor);
      // 如果无效，恢复到之前的值
      setCurrentColor(currentColor);
    }
  };

  return (
    <div className={styles.customColorPickerWrapper}>
      <ColorPicker
        value={currentColor}
        onChange={handleColorChange}
        trigger="click"
        showText={false}
        size="small"
        className={styles.colorPickerTrigger}
      >
        <div className={styles.colorBox} style={{ backgroundColor: currentColor }} />
      </ColorPicker>
      <Input
        value={currentColor}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        className={styles.colorInput}
        placeholder="#4a90e2"
        maxLength={7}
      />
    </div>
  );
};
