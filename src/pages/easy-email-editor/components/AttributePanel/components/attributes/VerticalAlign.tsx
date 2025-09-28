import { FC } from 'react';
import styles from '../index.less';

export interface VerticalAlignProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const VerticalAlign: FC<VerticalAlignProps> = ({ value = 'top', onChange, onBlur, label = 'Vertical align' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <select value={value} onChange={(e) => onChange?.(e.target.value)} onBlur={(e) => onBlur?.(e.target.value)} className={styles.attributeSelect}>
        <option value="top">Top</option>
        <option value="middle">Middle</option>
        <option value="bottom">Bottom</option>
      </select>
    </div>
  );
};
