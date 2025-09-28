import { FC } from 'react';
import styles from '../index.less';

export interface IconSizeProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const IconSize: FC<IconSizeProps> = ({ value = '20px', onChange, onBlur, label = 'Icon size' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={(e) => onBlur?.(e.target.value)}
        placeholder="20px"
        className={styles.attributeInput}
      />
    </div>
  );
};
