import { FC } from 'react';
import { InputField } from '../InputField';

export interface FontWeightProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const FontWeight: FC<FontWeightProps> = ({ value = '400', onChange, onBlur, label = 'Font weight', placeholder = '400' }) => {
  return (
    <InputField
      label={label}
      value={value}
      onChange={(val) => onChange?.(val)}
      onBlur={(val) => onBlur?.(val)}
      placeholder={placeholder}
      type="number"
    />
  );
};
