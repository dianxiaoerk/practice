import { FC } from 'react';
import { InputField } from '../InputField';

export interface HeightProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const Height: FC<HeightProps> = ({ value = '', onChange, onBlur, label = 'Height', placeholder = 'auto' }) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
