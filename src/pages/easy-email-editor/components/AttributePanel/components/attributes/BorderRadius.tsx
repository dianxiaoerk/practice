import { FC } from 'react';
import styles from '../index.less';

export interface BorderRadiusProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const BorderRadius: FC<BorderRadiusProps> = ({ value = '0', onChange, onBlur, label = 'Border radius' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={(e) => onBlur?.(e.target.value)}
        placeholder="0"
        className={styles.attributeInput}
      />
    </div>
  );
};
