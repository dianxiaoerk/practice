import { FC } from 'react';
import styles from './index.less';

export interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
  type?: 'text' | 'number' | 'url' | 'email';
  placeholder?: string;
  unit?: string; // 单位，如 'px', '%' 等
  width?: 'full' | 'half';
}

export const InputField: FC<InputFieldProps> = ({ label, value, onChange, onBlur, type = 'text', placeholder, unit, width = 'full' }) => {
  const containerClass = width === 'half' ? `${styles.attributeField} ${styles.half}` : styles.attributeField;

  const displayValue = unit && value.endsWith(unit) ? value.replace(unit, '') : value;
  const handleBlur = (inputValue: string) => {
    const finalValue = unit && !inputValue.endsWith(unit) ? inputValue + unit : inputValue;
    onBlur(finalValue);
  };

  return (
    <div className={containerClass}>
      <label className={styles.attributeLabel}>
        {label}
        {unit && <span style={{ color: '#999' }}> ({unit})</span>}
      </label>
      <input
        type={type}
        value={displayValue}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => handleBlur(e.target.value)}
        placeholder={placeholder}
        className={styles.attributeInput}
      />
    </div>
  );
};
