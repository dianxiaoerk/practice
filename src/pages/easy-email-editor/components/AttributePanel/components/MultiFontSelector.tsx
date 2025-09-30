import { FC, useState } from 'react';
import { Select } from '@antd';
import styles from './index.less';

export interface MultiFontSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
  defaultValue?: string;
}

const FONT_OPTIONS = [
  { label: 'Arial', value: 'Arial' },
  { label: 'Helvetica', value: 'Helvetica' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Times New Roman', value: 'Times New Roman' },
  { label: 'Verdana', value: 'Verdana' },
  { label: 'Courier New', value: 'Courier New' },
  { label: 'Trebuchet MS', value: 'Trebuchet MS' },
  { label: 'Lucida Grande', value: 'Lucida Grande' },
  { label: 'Tahoma', value: 'Tahoma' },
  { label: 'Palatino Linotype', value: 'Palatino Linotype' },
  { label: 'Impact', value: 'Impact' },
  { label: 'Comic Sans MS', value: 'Comic Sans MS' },
  { label: 'Apple System', value: '-apple-system' },
  { label: 'BlinkMacSystemFont', value: 'BlinkMacSystemFont' },
  { label: 'Segoe UI', value: 'Segoe UI' },
  { label: 'Roboto', value: 'Roboto' },
  { label: 'Oxygen', value: 'Oxygen' },
  { label: 'Ubuntu', value: 'Ubuntu' },
  { label: 'Cantarell', value: 'Cantarell' },
  { label: 'Fira Sans', value: 'Fira Sans' },
  { label: 'Droid Sans', value: 'Droid Sans' },
  { label: 'Helvetica Neue', value: 'Helvetica Neue' },
  { label: 'sans-serif', value: 'sans-serif' },
  { label: 'serif', value: 'serif' },
  { label: 'monospace', value: 'monospace' },
];

// 解析字符串为数组
const parseFontFamily = (fontFamily: string): string[] => {
  if (!fontFamily) return [];

  // 移除引号并按逗号分割
  return fontFamily
    .split(',')
    .map((font) => font.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
};

// 将数组转换为字符串
const formatFontFamily = (fonts: string[]): string => {
  return fonts
    .map((font) => {
      // 如果字体名包含空格，需要加引号
      if (font.includes(' ') && !font.startsWith('-')) {
        return `'${font}'`;
      }
      return font;
    })
    .join(', ');
};

export const MultiFontSelector: FC<MultiFontSelectorProps> = ({ value = '', onChange, defaultValue = '' }) => {
  const [selectedFonts, setSelectedFonts] = useState<string[]>(() => parseFontFamily(value || defaultValue));

  const handleChange = (values: string[]) => {
    setSelectedFonts(values);
    const fontFamilyString = formatFontFamily(values);
    onChange?.(fontFamilyString);
  };

  return (
    <Select
      mode="multiple"
      allowClear
      style={{ width: '100%' }}
      placeholder="Select fonts"
      value={selectedFonts}
      onChange={handleChange}
      options={FONT_OPTIONS}
      maxTagCount="responsive"
      className={styles.multiFontSelector}
    />
  );
};
