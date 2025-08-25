import { FC } from 'react';
import { ColorItem } from './colorConstants';

interface ColorGridProps {
  colors: ColorItem[];
  onColorSelect: (color: string) => void;
  currentColor?: string;
}

// 颜色网格组件
export const ColorGrid: FC<ColorGridProps> = ({ colors, onColorSelect, currentColor }) => {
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
