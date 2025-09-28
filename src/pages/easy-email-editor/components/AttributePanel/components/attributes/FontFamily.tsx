import { FC } from 'react';
import { InputField } from '../InputField';

export interface FontFamilyProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const FontFamily: FC<FontFamilyProps> = ({
  value = '',
  onChange,
  onBlur,
  label = 'Font family',
  placeholder = '-apple-system, BlinkMacSystemFont, sans-serif',
}) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
