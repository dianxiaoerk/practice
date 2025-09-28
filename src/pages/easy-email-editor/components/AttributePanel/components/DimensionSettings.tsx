import { FC } from 'react';
import { InputField } from './InputField';
import { SpacingSettings } from './SpacingSettings';

export interface DimensionSettingsProps {
  // 尺寸
  width?: string;
  height?: string;
  showWidth?: boolean;
  showHeight?: boolean;

  // 内边距
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  showPadding?: boolean;
  showAllPaddingDirections?: boolean;

  // 内边距 (Inner padding for Button)
  innerPaddingTop?: string;
  innerPaddingBottom?: string;
  innerPaddingLeft?: string;
  innerPaddingRight?: string;
  showInnerPadding?: boolean;

  // 对齐
  align?: 'left' | 'center' | 'right';
  showAlign?: boolean;

  // 模式 (Hero)
  mode?: 'fluid' | 'fixed';
  showMode?: boolean;

  // 垂直对齐 (Hero)
  verticalAlign?: string;
  showVerticalAlign?: boolean;

  // 回调函数
  onWidthChange?: (value: string) => void;
  onHeightChange?: (value: string) => void;
  onPaddingChange?: (direction: string, value: string) => void;
  onInnerPaddingChange?: (direction: string, value: string) => void;
  onAlignChange?: (value: string) => void;
  onModeChange?: (value: string) => void;
  onVerticalAlignChange?: (value: string) => void;

  // Blur 回调
  onWidthBlur?: (value: string) => void;
  onHeightBlur?: (value: string) => void;
  onPaddingBlur?: (direction: string, value: string) => void;
  onInnerPaddingBlur?: (direction: string, value: string) => void;
  onAlignBlur?: (value: string) => void;
  onModeBlur?: (value: string) => void;
  onVerticalAlignBlur?: (value: string) => void;
}

export const DimensionSettings: FC<DimensionSettingsProps> = ({
  width = '',
  height = '',
  showWidth = true,
  showHeight = true,

  paddingTop = '0',
  paddingBottom = '0',
  paddingLeft = '0',
  paddingRight = '0',
  showPadding = true,
  showAllPaddingDirections = true,

  innerPaddingTop = '0',
  innerPaddingBottom = '0',
  innerPaddingLeft = '0',
  innerPaddingRight = '0',
  showInnerPadding = false,

  align = 'left',
  showAlign = true,

  mode = 'fluid',
  showMode = false,

  verticalAlign = 'top',
  showVerticalAlign = false,

  onWidthChange,
  onHeightChange,
  onPaddingChange,
  onInnerPaddingChange,
  onAlignChange,
  onModeChange,
  onVerticalAlignChange,

  onWidthBlur,
  onHeightBlur,
  onPaddingBlur,
  onInnerPaddingBlur,
  onAlignBlur,
  onModeBlur,
  onVerticalAlignBlur,
}) => {
  return (
    <div>
      {/* Mode (Hero) */}
      {showMode && (
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Mode</label>
          <div style={{ display: 'flex', gap: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
              <input
                type="radio"
                name="mode"
                value="fluid"
                checked={mode === 'fluid'}
                onChange={(e) => {
                  onModeChange?.(e.target.value);
                  onModeBlur?.(e.target.value);
                }}
              />
              Fluid height
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
              <input
                type="radio"
                name="mode"
                value="fixed"
                checked={mode === 'fixed'}
                onChange={(e) => {
                  onModeChange?.(e.target.value);
                  onModeBlur?.(e.target.value);
                }}
              />
              Fixed height
            </label>
          </div>
        </div>
      )}

      {/* Width & Height */}
      {(showWidth || showHeight) && (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          {showWidth && (
            <InputField
              label="Width"
              value={width}
              onChange={(value) => onWidthChange?.(value)}
              onBlur={(value) => onWidthBlur?.(value)}
              width="half"
            />
          )}
          {showHeight && (
            <InputField
              label="Height"
              value={height}
              onChange={(value) => onHeightChange?.(value)}
              onBlur={(value) => onHeightBlur?.(value)}
              width="half"
            />
          )}
        </div>
      )}

      {/* Padding */}
      {showPadding && (
        <SpacingSettings
          title="Padding"
          top={paddingTop}
          bottom={paddingBottom}
          left={paddingLeft}
          right={paddingRight}
          showAllDirections={showAllPaddingDirections}
          onTopChange={(value) => onPaddingChange?.('top', value)}
          onBottomChange={(value) => onPaddingChange?.('bottom', value)}
          onLeftChange={(value) => onPaddingChange?.('left', value)}
          onRightChange={(value) => onPaddingChange?.('right', value)}
          onTopBlur={(value) => onPaddingBlur?.('top', value)}
          onBottomBlur={(value) => onPaddingBlur?.('bottom', value)}
          onLeftBlur={(value) => onPaddingBlur?.('left', value)}
          onRightBlur={(value) => onPaddingBlur?.('right', value)}
        />
      )}

      {/* Inner Padding (Button) */}
      {showInnerPadding && (
        <SpacingSettings
          title="Inner padding"
          top={innerPaddingTop}
          bottom={innerPaddingBottom}
          left={innerPaddingLeft}
          right={innerPaddingRight}
          showAllDirections={true}
          onTopChange={(value) => onInnerPaddingChange?.('top', value)}
          onBottomChange={(value) => onInnerPaddingChange?.('bottom', value)}
          onLeftChange={(value) => onInnerPaddingChange?.('left', value)}
          onRightChange={(value) => onInnerPaddingChange?.('right', value)}
          onTopBlur={(value) => onInnerPaddingBlur?.('top', value)}
          onBottomBlur={(value) => onInnerPaddingBlur?.('bottom', value)}
          onLeftBlur={(value) => onInnerPaddingBlur?.('left', value)}
          onRightBlur={(value) => onInnerPaddingBlur?.('right', value)}
        />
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
                  name="align"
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

      {/* Vertical Align (Hero) */}
      {showVerticalAlign && (
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Vertical align</label>
          <select
            value={verticalAlign}
            onChange={(e) => {
              onVerticalAlignChange?.(e.target.value);
              onVerticalAlignBlur?.(e.target.value);
            }}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          >
            <option value="top">top</option>
            <option value="middle">middle</option>
            <option value="bottom">bottom</option>
          </select>
        </div>
      )}
    </div>
  );
};
