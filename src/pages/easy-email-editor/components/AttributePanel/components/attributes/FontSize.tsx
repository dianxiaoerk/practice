import { FC } from 'react';
import { InputField } from '../InputField';

export interface FontSizeProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const FontSize: FC<FontSizeProps> = ({ value = '', onChange, onBlur, label = 'Font size', placeholder = '14' }) => {
  return (
    <InputField
      label={label}
      value={value}
      onChange={(val) => onChange?.(val)}
      onBlur={(val) => onBlur?.(val)}
      placeholder={placeholder}
      unit="px"
      type="number"
    />
  );
};
