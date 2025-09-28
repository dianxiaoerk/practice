import { FC } from 'react';
import styles from '../index.less';

export interface BackgroundSizeProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  type?: 'width' | 'height';
}

export const BackgroundSize: FC<BackgroundSizeProps> = ({ value = 'auto', onChange, onBlur, label, type = 'width' }) => {
  const defaultLabel = type === 'width' ? 'Background width' : 'Background height';

  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label || defaultLabel}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={(e) => onBlur?.(e.target.value)}
        placeholder="auto"
        className={styles.attributeInput}
      />
    </div>
  );
};
