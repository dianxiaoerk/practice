import { FC } from 'react';
import { SpacingSettings } from '../SpacingSettings';

export interface PaddingProps {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  showResetAll?: boolean;
  onTopChange?: (value: string) => void;
  onBottomChange?: (value: string) => void;
  onLeftChange?: (value: string) => void;
  onRightChange?: (value: string) => void;
  onTopBlur?: (value: string) => void;
  onBottomBlur?: (value: string) => void;
  onLeftBlur?: (value: string) => void;
  onRightBlur?: (value: string) => void;
}

export const Padding: FC<PaddingProps> = ({
  top = '0',
  bottom = '0',
  left = '0',
  right = '0',
  onTopChange,
  onBottomChange,
  onLeftChange,
  onRightChange,
  onTopBlur,
  onBottomBlur,
  onLeftBlur,
  onRightBlur,
}) => {
  return (
    <SpacingSettings
      title="Padding"
      top={top}
      bottom={bottom}
      left={left}
      right={right}
      showAllDirections={true}
      onTopChange={onTopChange}
      onBottomChange={onBottomChange}
      onLeftChange={onLeftChange}
      onRightChange={onRightChange}
      onTopBlur={onTopBlur}
      onBottomBlur={onBottomBlur}
      onLeftBlur={onLeftBlur}
      onRightBlur={onRightBlur}
    />
  );
};
