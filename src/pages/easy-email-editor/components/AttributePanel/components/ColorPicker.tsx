import { FC } from 'react';
import styles from './index.less';

export interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
  onColorChange: (value: string) => void; // 颜色选择器立即生效的回调
}

export const ColorPicker: FC<ColorPickerProps> = ({ label, value, onChange, onBlur, onColorChange }) => {
  // 将颜色名称转换为十六进制，如果不是有效颜色则使用原值
  const getHexColor = (color: string): string => {
    // 如果已经是十六进制格式，直接返回
    if (/^#[0-9A-F]{6}$/i.test(color)) {
      return color;
    }

    // 创建一个临时元素来获取计算后的颜色值
    const tempElement = document.createElement('div');
    tempElement.style.color = color;
    document.body.appendChild(tempElement);

    const computedColor = window.getComputedStyle(tempElement).color;
    document.body.removeChild(tempElement);

    // 如果是 rgb 格式，转换为十六进制
    if (computedColor.startsWith('rgb')) {
      const rgbMatch = computedColor.match(/\d+/g);
      if (rgbMatch && rgbMatch.length >= 3) {
        const hex =
          '#' +
          rgbMatch
            .slice(0, 3)
            .map((num) => parseInt(num).toString(16).padStart(2, '0'))
            .join('');
        return hex;
      }
    }

    // 如果无法转换，返回默认颜色
    return '#000000';
  };

  const hexValue = getHexColor(value);

  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <div className={styles.colorPickerWrapper}>
        <input
          type="color"
          value={hexValue}
          onChange={(e) => {
            onChange(e.target.value);
            onColorChange(e.target.value); // 颜色选择器立即生效
          }}
          className={styles.colorPickerPanel}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={(e) => onBlur(e.target.value)}
          className={styles.colorPickerInput}
        />
      </div>
    </div>
  );
};
