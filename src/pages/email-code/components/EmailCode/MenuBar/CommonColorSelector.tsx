import { FC, ReactNode } from 'react';
import { Dropdown, ColorPicker, Button } from '@antd';
import type { ColorPickerProps } from '@antd';
import { ToolbarButton } from './ToolbarButton';
import { PRESET_COLORS } from './colorConstants';
import { ColorGrid } from './ColorGrid';

interface CommonColorSelectorProps {
  currentColor: string;
  onColorChange: (color: string) => void;
  onClearColor: () => void;
  title: string;
  customColorLabel: string;
  clearButtonLabel: string;
  icon: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CommonColorSelector: FC<CommonColorSelectorProps> = ({
  currentColor,
  onColorChange,
  onClearColor,
  title,
  customColorLabel,
  clearButtonLabel,
  icon,
  open,
  onOpenChange,
}) => {
  const handleColorSelect = (color: string) => {
    onColorChange(color);
    onOpenChange(false);
  };

  const handleColorPickerChange: ColorPickerProps['onChange'] = (color) => {
    const hexColor = color.toHexString();
    onColorChange(hexColor);
  };

  const handleClearColor = () => {
    onClearColor();
    onOpenChange(false);
  };

  const dropdownContent = (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '6px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        padding: '4px',
      }}
    >
      {/* 预设颜色网格 */}
      <ColorGrid colors={PRESET_COLORS} onColorSelect={handleColorSelect} currentColor={currentColor} />

      {/* 分割线 */}
      <div
        style={{
          height: '1px',
          backgroundColor: '#f0f0f0',
          margin: '8px 4px',
        }}
      />

      {/* 自定义颜色选择器 */}
      <div style={{ padding: '8px', textAlign: 'center' }}>
        <div style={{ marginBottom: '8px', fontSize: '12px', color: '#666' }}>{customColorLabel}</div>
        <ColorPicker value={currentColor || '#000000'} onChange={handleColorPickerChange} showText size="small" format="hex" />
      </div>

      {/* 分割线 */}
      <div
        style={{
          height: '1px',
          backgroundColor: '#f0f0f0',
          margin: '8px 4px',
        }}
      />

      {/* 清除颜色按钮 */}
      <div style={{ padding: '8px', textAlign: 'center' }}>
        <Button
          size="small"
          onClick={handleClearColor}
          style={{
            width: '100%',
            fontSize: '12px',
          }}
        >
          {clearButtonLabel}
        </Button>
      </div>
    </div>
  );

  return (
    <Dropdown open={open} onOpenChange={onOpenChange} popupRender={() => dropdownContent} placement="bottom" trigger={['click']}>
      <ToolbarButton title={title} Icon={() => icon} />
    </Dropdown>
  );
};
