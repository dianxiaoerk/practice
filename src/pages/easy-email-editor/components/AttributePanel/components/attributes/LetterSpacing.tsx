import { FC } from 'react';
import { InputField } from '../InputField';

export interface LetterSpacingProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const LetterSpacing: FC<LetterSpacingProps> = ({ value = '', onChange, onBlur, label = 'Letter spacing', placeholder = '0px' }) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
