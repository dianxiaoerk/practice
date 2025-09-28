import { FC } from 'react';
import { InputField } from '../InputField';

export interface WidthProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const Width: FC<WidthProps> = ({ value = '', onChange, onBlur, label = 'Width', placeholder = '100px' }) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
