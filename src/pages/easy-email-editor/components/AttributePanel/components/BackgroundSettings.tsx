import { FC } from 'react';
import { InputField } from './InputField';
import { ColorPicker } from './ColorPicker';

export interface BackgroundSettingsProps {
  // 背景属性
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
  backgroundRepeat?: string;

  // 显示控制
  showBackgroundColor?: boolean;
  showBackgroundImage?: boolean;
  showBackgroundSize?: boolean;
  showBackgroundPosition?: boolean;
  showBackgroundRepeat?: boolean;

  // 提示文本
  imageHelpText?: string;

  // 重复选项
  backgroundRepeatOptions?: Array<{ label: string; value: string }>;

  // 回调函数
  onBackgroundColorChange?: (value: string) => void;
  onBackgroundImageChange?: (value: string) => void;
  onBackgroundSizeChange?: (value: string) => void;
  onBackgroundPositionChange?: (value: string) => void;
  onBackgroundRepeatChange?: (value: string) => void;

  // Blur 回调
  onBackgroundColorBlur?: (value: string) => void;
  onBackgroundImageBlur?: (value: string) => void;
  onBackgroundSizeBlur?: (value: string) => void;
  onBackgroundPositionBlur?: (value: string) => void;
  onBackgroundRepeatBlur?: (value: string) => void;
}

export const BackgroundSettings: FC<BackgroundSettingsProps> = ({
  backgroundColor = '#ffffff',
  backgroundImage = '',
  backgroundSize = '',
  backgroundPosition = 'center center',
  backgroundRepeat = 'repeat',

  showBackgroundColor = true,
  showBackgroundImage = true,
  showBackgroundSize = true,
  showBackgroundPosition = true,
  showBackgroundRepeat = true,

  imageHelpText = 'The image suffix should be .jpg, .jpeg, .png, .gif, etc. Otherwise, the picture may not be displayed normally.',

  backgroundRepeatOptions = [
    { label: 'repeat', value: 'repeat' },
    { label: 'no-repeat', value: 'no-repeat' },
    { label: 'repeat-x', value: 'repeat-x' },
    { label: 'repeat-y', value: 'repeat-y' },
  ],

  onBackgroundColorChange,
  onBackgroundImageChange,
  onBackgroundSizeChange,
  onBackgroundPositionChange,
  onBackgroundRepeatChange,

  onBackgroundColorBlur,
  onBackgroundImageBlur,
  onBackgroundSizeBlur,
  onBackgroundPositionBlur,
  onBackgroundRepeatBlur,
}) => {
  return (
    <div>
      {/* Background Image */}
      {showBackgroundImage && (
        <div style={{ marginBottom: '16px' }}>
          <InputField
            label="Background image"
            value={backgroundImage}
            onChange={(value) => onBackgroundImageChange?.(value)}
            onBlur={(value) => onBackgroundImageBlur?.(value)}
            type="url"
            placeholder="https://example.com/image.jpg"
          />
          {imageHelpText && (
            <div
              style={{
                fontSize: '11px',
                color: '#999',
                marginTop: '4px',
                padding: '8px',
                background: '#f9f9f9',
                borderRadius: '4px',
              }}
            >
              {imageHelpText}
            </div>
          )}
        </div>
      )}

      {/* Background Color & Repeat */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        {showBackgroundColor && (
          <ColorPicker
            label="Background color"
            value={backgroundColor}
            onChange={(value) => onBackgroundColorChange?.(value)}
            onBlur={(value) => onBackgroundColorBlur?.(value)}
            onColorChange={(value) => onBackgroundColorBlur?.(value)}
          />
        )}

        {showBackgroundRepeat && (
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Background repeat</label>
            <select
              value={backgroundRepeat}
              onChange={(e) => {
                onBackgroundRepeatChange?.(e.target.value);
                onBackgroundRepeatBlur?.(e.target.value);
              }}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              {backgroundRepeatOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Background Size & Position */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        {showBackgroundSize && (
          <InputField
            label="Background size"
            value={backgroundSize}
            onChange={(value) => onBackgroundSizeChange?.(value)}
            onBlur={(value) => onBackgroundSizeBlur?.(value)}
            placeholder="cover, contain, 100px, etc."
            width="half"
          />
        )}

        {showBackgroundPosition && (
          <InputField
            label="Background position"
            value={backgroundPosition}
            onChange={(value) => onBackgroundPositionChange?.(value)}
            onBlur={(value) => onBackgroundPositionBlur?.(value)}
            placeholder="center center"
            width="half"
          />
        )}
      </div>
    </div>
  );
};
