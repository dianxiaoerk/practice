import { FC } from 'react';
import styles from '../index.less';

export interface ModeProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const Mode: FC<ModeProps> = ({ value = 'horizontal', onChange, onBlur, label = 'Mode' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <select value={value} onChange={(e) => onChange?.(e.target.value)} onBlur={(e) => onBlur?.(e.target.value)} className={styles.attributeSelect}>
        <option value="horizontal">Horizontal</option>
        <option value="vertical">Vertical</option>
      </select>
    </div>
  );
};
