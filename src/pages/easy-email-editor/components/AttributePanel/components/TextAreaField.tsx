import { FC } from 'react';
import styles from './index.less';

export interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  monospace?: boolean;
}

export const TextAreaField: FC<TextAreaFieldProps> = ({ label, value, onChange, onBlur, placeholder, minHeight = '80px', monospace = false }) => {
  const textareaClass = monospace ? `${styles.attributeTextarea} ${styles.monospace}` : styles.attributeTextarea;

  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => onBlur(e.target.value)}
        placeholder={placeholder}
        className={textareaClass}
        style={{ minHeight }}
      />
    </div>
  );
};
