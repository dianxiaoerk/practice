import { FC } from 'react';
import { InputField } from '../InputField';

export interface ClassNameProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export const ClassName: FC<ClassNameProps> = ({ value = '', onChange, onBlur, label = 'Class name', placeholder = 'my-custom-class' }) => {
  return <InputField label={label} value={value} onChange={(val) => onChange?.(val)} onBlur={(val) => onBlur?.(val)} placeholder={placeholder} />;
};
