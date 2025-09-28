import { FC } from 'react';
import { InputField } from '../InputField';
import { ColorPicker } from '../ColorPicker';
import styles from '../index.less';

export interface BorderProps {
  borderWidth?: string;
  borderStyle?: string;
  borderColor?: string;
  onWidthChange?: (value: string) => void;
  onStyleChange?: (value: string) => void;
  onColorChange?: (value: string) => void;
  onWidthBlur?: (value: string) => void;
  onStyleBlur?: (value: string) => void;
  onColorBlur?: (value: string) => void;
}

export const Border: FC<BorderProps> = ({
  borderWidth = '0',
  borderStyle = 'none',
  borderColor = '#000000',
  onWidthChange,
  onStyleChange,
  onColorChange,
  onWidthBlur,
  onStyleBlur,
  onColorBlur,
}) => {
  return (
    <div className={styles.borderWrapper}>
      <div className={styles.borderGrid}>
        <div className={styles.borderGridItem}>
          <InputField
            label="Width"
            value={borderWidth}
            onChange={(val) => onWidthChange?.(val)}
            onBlur={(val) => onWidthBlur?.(val)}
            placeholder="0"
          />
        </div>
        <div className={styles.borderGridItem}>
          <div className={styles.attributeField}>
            <label className={styles.attributeLabel}>Style</label>
            <select
              value={borderStyle}
              onChange={(e) => onStyleChange?.(e.target.value)}
              onBlur={(e) => onStyleBlur?.(e.target.value)}
              className={styles.attributeSelect}
            >
              <option value="none">None</option>
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
              <option value="dotted">Dotted</option>
            </select>
          </div>
        </div>
        <div className={styles.borderGridItem}>
          <ColorPicker
            label="Color"
            value={borderColor}
            onChange={(val) => onColorChange?.(val)}
            onBlur={(val) => onColorBlur?.(val)}
            onColorChange={(val) => onColorChange?.(val)}
          />
        </div>
      </div>
    </div>
  );
};
