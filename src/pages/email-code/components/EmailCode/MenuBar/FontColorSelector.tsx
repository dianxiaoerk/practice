import { FC, useState } from 'react';
import { Dropdown, ColorPicker } from '@antd';
import type { ColorPickerProps } from '@antd';
import { ToolbarButton } from './ToolbarButton';
import { useTextColor } from './configs';
import { CommonBarProps } from './type';

// 预设颜色配置
const PRESET_COLORS = [
  { name: '黑色', value: '#000000' },
  { name: '深灰', value: '#666666' },
  { name: '灰色', value: '#999999' },
  { name: '浅灰', value: '#cccccc' },
  { name: '红色', value: '#ff0000' },
  { name: '橙色', value: '#ff8c00' },
  { name: '黄色', value: '#ffff00' },
  { name: '绿色', value: '#00ff00' },
  { name: '青色', value: '#00ffff' },
  { name: '蓝色', value: '#0000ff' },
  { name: '紫色', value: '#8000ff' },
  { name: '粉色', value: '#ff69b4' },
  { name: '棕色', value: '#8b4513' },
  { name: '深红', value: '#8b0000' },
  { name: '深绿', value: '#006400' },
  { name: '深蓝', value: '#000080' },
];

type FontColorSelectorProps = CommonBarProps;

// 颜色网格组件
const ColorGrid: FC<{
  colors: typeof PRESET_COLORS;
  onColorSelect: (color: string) => void;
  currentColor?: string;
}> = ({ colors, onColorSelect, currentColor }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: '4px',
        padding: '8px',
        maxWidth: '200px',
      }}
    >
      {colors.map((color) => (
        <div
          key={color.value}
          style={{
            width: '20px',
            height: '20px',
            backgroundColor: color.value,
            borderRadius: '2px',
            cursor: 'pointer',
            border: currentColor === color.value ? '2px solid #1890ff' : '1px solid #d9d9d9',
            transition: 'all 0.2s',
          }}
          title={color.name}
          onClick={() => onColorSelect(color.value)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
      ))}
    </div>
  );
};

export const FontColorSelector: FC<FontColorSelectorProps> = ({ editor }) => {
  const { currentColor, setTextColor } = useTextColor(editor);
  const [open, setOpen] = useState(false);

  const handleColorSelect = (color: string) => {
    setTextColor(color);
    setOpen(false);
  };

  const handleColorPickerChange: ColorPickerProps['onChange'] = (color) => {
    const hexColor = color.toHexString();
    setTextColor(hexColor);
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
        <div style={{ marginBottom: '8px', fontSize: '12px', color: '#666' }}>自定义颜色</div>
        <ColorPicker value={currentColor || '#000000'} onChange={handleColorPickerChange} showText size="small" format="hex" />
      </div>
    </div>
  );

  return (
    <Dropdown open={open} onOpenChange={setOpen} popupRender={() => dropdownContent} placement="bottom" trigger={['click']}>
      <ToolbarButton
        title="字体颜色"
        style={{ lineHeight: 1 }}
        Icon={() => (
          <div style={{ position: 'relative' }}>
            <span style={{ fontSize: '16px' }}>A</span>
            {/*<FontColorsOutlined style={{ fontSize: '16px' }} />*/}
            {/* 当前颜色指示器 */}
            <span
              style={{
                position: 'absolute',
                bottom: '-2px',
                left: '0',
                right: '0',
                height: '2px',
                backgroundColor: currentColor || '#000000',
                borderRadius: '1px',
              }}
            ></span>
          </div>
        )}
      />
    </Dropdown>
  );
};
