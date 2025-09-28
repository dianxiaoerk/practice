import { FC } from 'react';
import { ColorPicker } from '../ColorPicker';

export interface ContainerBackgroundColorProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  onColorChange?: (value: string) => void;
  label?: string;
  title?: string;
}

export const ContainerBackgroundColor: FC<ContainerBackgroundColorProps> = ({
  value = 'transparent',
  onChange,
  onBlur,
  onColorChange,
  label,
  title,
}) => {
  const displayLabel = title || label || 'Container Background';

  return (
    <ColorPicker
      label={displayLabel}
      value={value}
      onChange={(val) => onChange?.(val)}
      onBlur={(val) => onBlur?.(val)}
      onColorChange={(val) => onColorChange?.(val)}
    />
  );
};
