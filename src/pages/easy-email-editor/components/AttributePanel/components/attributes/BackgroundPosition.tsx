import { FC } from 'react';
import styles from '../index.less';

export interface BackgroundPositionProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
}

export const BackgroundPosition: FC<BackgroundPositionProps> = ({ value = 'center center', onChange, onBlur, label = 'Background position' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={(e) => onBlur?.(e.target.value)}
        placeholder="center center"
        className={styles.attributeInput}
      />
    </div>
  );
};
