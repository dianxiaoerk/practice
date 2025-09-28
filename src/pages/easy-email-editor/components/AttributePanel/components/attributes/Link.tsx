import { FC } from 'react';
import { InputField } from '../InputField';
import styles from '../index.less';

export interface LinkProps {
  href?: string;
  target?: string;
  onHrefChange?: (value: string) => void;
  onTargetChange?: (value: string) => void;
  onHrefBlur?: (value: string) => void;
  onTargetBlur?: (value: string) => void;
}

export const Link: FC<LinkProps> = ({ href = '', target = '_blank', onHrefChange, onTargetChange, onHrefBlur, onTargetBlur }) => {
  return (
    <div className={styles.linkWrapper}>
      <div className={styles.linkGrid}>
        <div className={styles.linkUrlInput}>
          <InputField
            label="Link URL"
            value={href}
            onChange={(val) => onHrefChange?.(val)}
            onBlur={(val) => onHrefBlur?.(val)}
            placeholder="https://example.com"
          />
        </div>
        <div className={styles.linkTargetSelect}>
          <div className={styles.attributeField}>
            <label className={styles.attributeLabel}>Target</label>
            <select
              value={target}
              onChange={(e) => onTargetChange?.(e.target.value)}
              onBlur={(e) => onTargetBlur?.(e.target.value)}
              className={styles.attributeSelect}
            >
              <option value="_blank">New Window</option>
              <option value="_self">Same Window</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
