import { FC } from 'react';
import { ImageUploader } from './ImageUploader';
import { BackgroundColor } from './BackgroundColor';
import { InputField } from '../InputField';
import { Grid } from '@arco-design/web-react';
import styles from '../index.less';

export interface BackgroundProps {
  backgroundUrl?: string;
  backgroundColor?: string;
  backgroundRepeat?: string;
  backgroundSize?: string;
  onUrlChange?: (value: string) => void;
  onColorChange?: (value: string) => void;
  onRepeatChange?: (value: string) => void;
  onSizeChange?: (value: string) => void;
  onUrlBlur?: (value: string) => void;
  onColorBlur?: (value: string) => void;
  onRepeatBlur?: (value: string) => void;
  onSizeBlur?: (value: string) => void;
}

export const Background: FC<BackgroundProps> = ({
  backgroundUrl = '',
  backgroundColor = 'transparent',
  backgroundRepeat = 'no-repeat',
  backgroundSize = '',
  onUrlChange,
  onColorChange,
  onRepeatChange,
  onSizeChange,
  onUrlBlur,
  onColorBlur,
  onRepeatBlur,
  onSizeBlur,
}) => {
  return (
    <div className={styles.backgroundWrapper}>
      <div style={{ marginBottom: '16px' }}>
        <ImageUploader
          label="Background image"
          value={backgroundUrl}
          onChange={(val) => onUrlChange?.(val)}
          onBlur={(val) => onUrlBlur?.(val)}
          helpText="The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally."
        />
      </div>

      <Grid.Row gutter={16}>
        <Grid.Col span={12}>
          <BackgroundColor
            label="Background color"
            value={backgroundColor}
            onChange={(val) => onColorChange?.(val)}
            onBlur={(val) => onColorBlur?.(val)}
            onColorChange={(val) => onColorChange?.(val)}
          />
        </Grid.Col>
        <Grid.Col span={12}>
          <div className={styles.attributeField}>
            <label className={styles.attributeLabel}>Background repeat</label>
            <select
              value={backgroundRepeat}
              onChange={(e) => onRepeatChange?.(e.target.value)}
              onBlur={(e) => onRepeatBlur?.(e.target.value)}
              className={styles.attributeSelect}
            >
              <option value="no-repeat">No repeat</option>
              <option value="repeat">Repeat</option>
              <option value="repeat-x">Repeat X</option>
              <option value="repeat-y">Repeat Y</option>
            </select>
          </div>
        </Grid.Col>
      </Grid.Row>

      <div style={{ marginTop: '16px' }}>
        <InputField
          label="Background size"
          value={backgroundSize}
          onChange={(val) => onSizeChange?.(val)}
          onBlur={(val) => onSizeBlur?.(val)}
          placeholder="auto"
        />
      </div>
    </div>
  );
};
