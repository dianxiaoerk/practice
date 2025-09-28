import { FC } from 'react';
import styles from '../index.less';

export interface HeroModeProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const HeroMode: FC<HeroModeProps> = ({ value = 'fluid-height', onChange, onBlur, label = 'Mode' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <select value={value} onChange={(e) => onChange?.(e.target.value)} onBlur={(e) => onBlur?.(e.target.value)} className={styles.attributeSelect}>
        <option value="fluid-height">Fluid height</option>
        <option value="fixed-height">Fixed height</option>
      </select>
    </div>
  );
};
