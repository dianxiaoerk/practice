import { FC } from 'react';
import { InputField } from '../InputField';

export interface LineHeightProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const LineHeight: FC<LineHeightProps> = ({ value = '', onChange, onBlur, label = 'Line height', placeholder = '1.4' }) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
