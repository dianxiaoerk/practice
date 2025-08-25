import { FC, useState } from 'react';
import { Dropdown, ColorPicker } from '@antd';
import type { ColorPickerProps } from '@antd';
import { ToolbarButton } from './ToolbarButton';
import { useBackgroundColor } from './configs';
import { CommonBarProps } from './type';
import { PRESET_COLORS } from './colorConstants';
import { ColorGrid } from './ColorGrid';
import { PaintBucket } from 'lucide-react';
import styles from '@/pages/email-code/components/EmailCode/MenuBar/index.less';

type BackgroundSelectorProps = CommonBarProps;

export const BackgroundSelector: FC<BackgroundSelectorProps> = ({ editor }) => {
  const { currentBackgroundColor, setBackgroundColor } = useBackgroundColor(editor);
  const [open, setOpen] = useState(false);

  const handleColorSelect = (color: string) => {
    setBackgroundColor(color);
    setOpen(false);
  };

  const handleColorPickerChange: ColorPickerProps['onChange'] = (color) => {
    const hexColor = color.toHexString();
    setBackgroundColor(hexColor);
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
      <ColorGrid colors={PRESET_COLORS} onColorSelect={handleColorSelect} currentColor={currentBackgroundColor} />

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
        <div style={{ marginBottom: '8px', fontSize: '12px', color: '#666' }}>自定义背景色</div>
        <ColorPicker value={currentBackgroundColor || '#000000'} onChange={handleColorPickerChange} showText size="small" format="hex" />
      </div>
    </div>
  );

  return (
    <Dropdown open={open} onOpenChange={setOpen} popupRender={() => dropdownContent} placement="bottom" trigger={['click']}>
      <ToolbarButton
        title="背景颜色"
        Icon={() => (
          <div className={styles.colorBarWrapper}>
            <PaintBucket size={14} />
            <span className={styles.colorBar} style={{ background: currentBackgroundColor || '#000000' }}></span>
          </div>
        )}
      />
    </Dropdown>
  );
};
