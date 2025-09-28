import { FC } from 'react';
import { InputField } from './InputField';

export interface TypographySettingsProps {
  // 字体属性
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  lineHeight?: string;
  letterSpacing?: string;

  // 样式选项
  textDecoration?: string;
  fontStyle?: string;
  align?: 'left' | 'center' | 'right';

  // 显示控制
  showFontFamily?: boolean;
  showFontSize?: boolean;
  showFontWeight?: boolean;
  showLineHeight?: boolean;
  showLetterSpacing?: boolean;
  showTextDecoration?: boolean;
  showFontStyle?: boolean;
  showAlign?: boolean;

  // 选项配置
  fontWeightOptions?: Array<{ label: string; value: string }>;
  textDecorationOptions?: Array<{ label: string; value: string }>;

  // 回调函数
  onFontFamilyChange?: (value: string) => void;
  onFontSizeChange?: (value: string) => void;
  onFontWeightChange?: (value: string) => void;
  onLineHeightChange?: (value: string) => void;
  onLetterSpacingChange?: (value: string) => void;
  onTextDecorationChange?: (value: string) => void;
  onFontStyleChange?: (value: string) => void;
  onAlignChange?: (value: string) => void;

  // Blur 回调
  onFontFamilyBlur?: (value: string) => void;
  onFontSizeBlur?: (value: string) => void;
  onFontWeightBlur?: (value: string) => void;
  onLineHeightBlur?: (value: string) => void;
  onLetterSpacingBlur?: (value: string) => void;
  onTextDecorationBlur?: (value: string) => void;
  onFontStyleBlur?: (value: string) => void;
  onAlignBlur?: (value: string) => void;
}

export const TypographySettings: FC<TypographySettingsProps> = ({
  fontFamily = '',
  fontSize = '',
  fontWeight = 'Normal',
  lineHeight = '',
  letterSpacing = '',
  textDecoration = 'None',
  fontStyle = 'Normal',
  align = 'left',

  showFontFamily = true,
  showFontSize = true,
  showFontWeight = true,
  showLineHeight = true,
  showLetterSpacing = true,
  showTextDecoration = true,
  showFontStyle = true,
  showAlign = true,

  fontWeightOptions = [
    { label: 'Normal', value: '400' },
    { label: 'Bold', value: '700' },
    { label: '100', value: '100' },
    { label: '200', value: '200' },
    { label: '300', value: '300' },
    { label: '500', value: '500' },
    { label: '600', value: '600' },
    { label: '800', value: '800' },
    { label: '900', value: '900' },
  ],

  textDecorationOptions = [
    { label: 'None', value: 'none' },
    { label: 'Underline', value: 'underline' },
    { label: 'Overline', value: 'overline' },
    { label: 'Line-through', value: 'line-through' },
  ],

  onFontFamilyChange,
  onFontSizeChange,
  onFontWeightChange,
  onLineHeightChange,
  onLetterSpacingChange,
  onTextDecorationChange,
  onFontStyleChange,
  onAlignChange,

  onFontFamilyBlur,
  onFontSizeBlur,
  onFontWeightBlur,
  onLineHeightBlur,
  onLetterSpacingBlur,
  onTextDecorationBlur,
  onFontStyleBlur,
  onAlignBlur,
}) => {
  return (
    <div>
      {/* Font family & Font size */}
      {(showFontFamily || showFontSize) && (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          {showFontFamily && (
            <InputField
              label="Font family"
              value={fontFamily}
              onChange={(value) => onFontFamilyChange?.(value)}
              onBlur={(value) => onFontFamilyBlur?.(value)}
              width="half"
            />
          )}
          {showFontSize && (
            <InputField
              label="Font size"
              value={fontSize}
              onChange={(value) => onFontSizeChange?.(value)}
              onBlur={(value) => onFontSizeBlur?.(value)}
              unit="px"
              width="half"
            />
          )}
        </div>
      )}

      {/* Font weight & Line height */}
      {(showFontWeight || showLineHeight) && (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          {showFontWeight && (
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Font weight</label>
              <select
                value={fontWeight}
                onChange={(e) => {
                  onFontWeightChange?.(e.target.value);
                  onFontWeightBlur?.(e.target.value);
                }}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
              >
                {fontWeightOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          {showLineHeight && (
            <InputField
              label="Line height"
              value={lineHeight}
              onChange={(value) => onLineHeightChange?.(value)}
              onBlur={(value) => onLineHeightBlur?.(value)}
              width="half"
            />
          )}
        </div>
      )}

      {/* Text decoration & Letter spacing */}
      {(showTextDecoration || showLetterSpacing) && (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          {showTextDecoration && (
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Text decoration</label>
              <select
                value={textDecoration}
                onChange={(e) => {
                  onTextDecorationChange?.(e.target.value);
                  onTextDecorationBlur?.(e.target.value);
                }}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
              >
                {textDecorationOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          {showLetterSpacing && (
            <InputField
              label="Letter spacing"
              value={letterSpacing}
              onChange={(value) => onLetterSpacingChange?.(value)}
              onBlur={(value) => onLetterSpacingBlur?.(value)}
              width="half"
            />
          )}
        </div>
      )}

      {/* Align */}
      {showAlign && (
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Align</label>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['left', 'center', 'right'].map((alignOption) => (
              <label key={alignOption} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                <input
                  type="radio"
                  name="text-align"
                  value={alignOption}
                  checked={align === alignOption}
                  onChange={(e) => {
                    onAlignChange?.(e.target.value);
                    onAlignBlur?.(e.target.value);
                  }}
                />
                {alignOption}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Font style */}
      {showFontStyle && (
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Font style</label>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Normal', 'Italic'].map((styleOption) => (
              <label key={styleOption} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                <input
                  type="radio"
                  name="font-style"
                  value={styleOption.toLowerCase()}
                  checked={fontStyle.toLowerCase() === styleOption.toLowerCase()}
                  onChange={(e) => {
                    onFontStyleChange?.(e.target.value);
                    onFontStyleBlur?.(e.target.value);
                  }}
                />
                {styleOption}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
