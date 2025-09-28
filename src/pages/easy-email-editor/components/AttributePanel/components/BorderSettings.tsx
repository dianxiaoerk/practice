import { FC } from 'react';
import { InputField } from './InputField';

export interface BorderSettingsProps {
  // 边框属性
  borderWidth?: string;
  borderStyle?: string;
  borderColor?: string;
  borderRadius?: string;

  // 显示控制
  showBorderWidth?: boolean;
  showBorderStyle?: boolean;
  showBorderColor?: boolean;
  showBorderRadius?: boolean;

  // 样式选项
  borderStyleOptions?: Array<{ label: string; value: string }>;

  // 回调函数
  onBorderWidthChange?: (value: string) => void;
  onBorderStyleChange?: (value: string) => void;
  onBorderColorChange?: (value: string) => void;
  onBorderRadiusChange?: (value: string) => void;

  // Blur 回调
  onBorderWidthBlur?: (value: string) => void;
  onBorderStyleBlur?: (value: string) => void;
  onBorderColorBlur?: (value: string) => void;
  onBorderRadiusBlur?: (value: string) => void;
}

export const BorderSettings: FC<BorderSettingsProps> = ({
  borderWidth = '1',
  borderStyle = 'solid',
  borderColor = '#000000',
  borderRadius = '0',

  showBorderWidth = true,
  showBorderStyle = true,
  showBorderColor = true,
  showBorderRadius = true,

  borderStyleOptions = [
    { label: 'None', value: 'none' },
    { label: 'Solid', value: 'solid' },
    { label: 'Dashed', value: 'dashed' },
    { label: 'Dotted', value: 'dotted' },
    { label: 'Double', value: 'double' },
    { label: 'Groove', value: 'groove' },
    { label: 'Ridge', value: 'ridge' },
    { label: 'Inset', value: 'inset' },
    { label: 'Outset', value: 'outset' },
  ],

  onBorderWidthChange,
  onBorderStyleChange,
  onBorderColorChange,
  onBorderRadiusChange,

  onBorderWidthBlur,
  onBorderStyleBlur,
  onBorderColorBlur,
  onBorderRadiusBlur,
}) => {
  return (
    <div>
      {/* Border width, style, color */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {showBorderWidth && (
          <div style={{ flex: '0 0 80px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Width</label>
            <InputField
              label=""
              value={borderWidth}
              onChange={(value) => onBorderWidthChange?.(value)}
              onBlur={(value) => onBorderWidthBlur?.(value)}
              unit="px"
            />
          </div>
        )}

        {showBorderStyle && (
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Style</label>
            <select
              value={borderStyle}
              onChange={(e) => {
                onBorderStyleChange?.(e.target.value);
                onBorderStyleBlur?.(e.target.value);
              }}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              {borderStyleOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {showBorderColor && (
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Color</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="color"
                value={borderColor}
                onChange={(e) => {
                  onBorderColorChange?.(e.target.value);
                  onBorderColorBlur?.(e.target.value);
                }}
                style={{
                  width: '32px',
                  height: '32px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              />
              <input
                type="text"
                value={borderColor}
                onChange={(e) => onBorderColorChange?.(e.target.value)}
                onBlur={(e) => onBorderColorBlur?.(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Border radius */}
      {showBorderRadius && (
        <InputField
          label="Border radius"
          value={borderRadius}
          onChange={(value) => onBorderRadiusChange?.(value)}
          onBlur={(value) => onBorderRadiusBlur?.(value)}
          unit="px"
        />
      )}
    </div>
  );
};
