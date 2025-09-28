import { FC } from 'react';

export interface FontSettingsProps {
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: string;
  onFontFamilyChange: (value: string) => void;
  onFontSizeChange: (value: string) => void;
  onLineHeightChange: (value: string) => void;
  onFontWeightChange: (value: string) => void;
  onFontFamilyBlur: (value: string) => void;
  onFontSizeBlur: (value: string) => void;
  onLineHeightBlur: (value: string) => void;
  onFontWeightBlur: (value: string) => void;
}

export const FontSettings: FC<FontSettingsProps> = ({
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
  onFontFamilyChange,
  onFontSizeChange,
  onLineHeightChange,
  onFontWeightChange,
  onFontFamilyBlur,
  onFontSizeBlur,
  onLineHeightBlur,
  onFontWeightBlur,
}) => {
  return (
    <>
      {/* Font family 和 Font size */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Font family</label>
          <input
            type="text"
            value={fontFamily}
            onChange={(e) => onFontFamilyChange(e.target.value)}
            onBlur={(e) => onFontFamilyBlur(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Font size (px)</label>
          <input
            type="number"
            value={fontSize.replace('px', '')}
            onChange={(e) => onFontSizeChange(e.target.value)}
            onBlur={(e) => onFontSizeBlur(e.target.value + 'px')}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>
      </div>

      {/* Line height 和 Font weight */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Line height</label>
          <input
            type="text"
            value={lineHeight}
            onChange={(e) => onLineHeightChange(e.target.value)}
            onBlur={(e) => onLineHeightBlur(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Font weight</label>
          <input
            type="number"
            value={fontWeight}
            onChange={(e) => onFontWeightChange(e.target.value)}
            onBlur={(e) => onFontWeightBlur(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>
      </div>
    </>
  );
};
