import { FC } from 'react';
import { ColorPicker } from '../ColorPicker';

export interface BackgroundColorProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  onColorChange?: (value: string) => void;
  label?: string;
}

export const BackgroundColor: FC<BackgroundColorProps> = ({ value = '#ffffff', onChange, onBlur, onColorChange, label = 'Background color' }) => {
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
