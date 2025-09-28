import { FC } from 'react';
import { ColorPicker } from '../ColorPicker';

export interface ColorProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  onColorChange?: (value: string) => void;
  label?: string;
}

export const Color: FC<ColorProps> = ({ value = 'transparent', onChange, onBlur, onColorChange, label = 'Color' }) => {
  return (
    <ColorPicker
      label={label}
      value={value}
      onChange={(val) => onChange?.(val)}
      onBlur={(val) => onBlur?.(val)}
      onColorChange={(val) => onColorChange?.(val)}
    />
  );
};
