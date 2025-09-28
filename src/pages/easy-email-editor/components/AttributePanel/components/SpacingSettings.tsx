import { FC } from 'react';
import styles from './index.less';

export interface SpacingSettingsProps {
  title: string;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  onTopChange?: (value: string) => void;
  onRightChange?: (value: string) => void;
  onBottomChange?: (value: string) => void;
  onLeftChange?: (value: string) => void;
  onTopBlur?: (value: string) => void;
  onRightBlur?: (value: string) => void;
  onBottomBlur?: (value: string) => void;
  onLeftBlur?: (value: string) => void;
  showAllDirections?: boolean; // 是否显示所有方向，默认只显示上下
}

export const SpacingSettings: FC<SpacingSettingsProps> = ({
  title,
  top = '0',
  right = '0',
  bottom = '0',
  left = '0',
  onTopChange,
  onRightChange,
  onBottomChange,
  onLeftChange,
  onTopBlur,
  onRightBlur,
  onBottomBlur,
  onLeftBlur,
  showAllDirections = false,
}) => {
  return (
    <div className={styles.spacingWrapper}>
      <label className={styles.spacingTitle}>{title}</label>

      <div className={styles.spacingGrid}>
        {/* Top */}
        <div className={styles.spacingItem}>
          <label className={styles.spacingItemLabel}>Top</label>
          <input
            type="text"
            value={top}
            onChange={(e) => onTopChange?.(e.target.value)}
            onBlur={(e) => onTopBlur?.(e.target.value)}
            className={styles.spacingItemInput}
          />
        </div>

        {/* Right */}
        {showAllDirections && (
          <div className={styles.spacingItem}>
            <label className={styles.spacingItemLabel}>Right</label>
            <input
              type="text"
              value={right}
              onChange={(e) => onRightChange?.(e.target.value)}
              onBlur={(e) => onRightBlur?.(e.target.value)}
              className={styles.spacingItemInput}
            />
          </div>
        )}

        {/* Bottom */}
        <div className={styles.spacingItem}>
          <label className={styles.spacingItemLabel}>Bottom</label>
          <input
            type="text"
            value={bottom}
            onChange={(e) => onBottomChange?.(e.target.value)}
            onBlur={(e) => onBottomBlur?.(e.target.value)}
            className={styles.spacingItemInput}
          />
        </div>

        {/* Left */}
        {showAllDirections && (
          <div className={styles.spacingItem}>
            <label className={styles.spacingItemLabel}>Left</label>
            <input
              type="text"
              value={left}
              onChange={(e) => onLeftChange?.(e.target.value)}
              onBlur={(e) => onLeftBlur?.(e.target.value)}
              className={styles.spacingItemInput}
            />
          </div>
        )}
      </div>
    </div>
  );
};
