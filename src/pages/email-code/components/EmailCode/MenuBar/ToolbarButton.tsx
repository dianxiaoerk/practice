import { memo, ElementType, forwardRef } from 'react';
import classnames from 'classnames';
import styles from './index.less';

interface ToolbarButtonProps {
  disabled?: boolean;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  Icon: ElementType;
}

export const ToolbarButton = memo(
  forwardRef<HTMLButtonElement, ToolbarButtonProps>(({ disabled, active, onClick, title, Icon }, ref) => {
    return (
      <button
        ref={ref}
        className={classnames(styles.toolbarButton, {
          [styles.toolbarButtonActive as string]: active,
          [styles.toolbarButtonDisabled as string]: disabled,
        })}
        onClick={disabled ? undefined : onClick}
        title={title}
        type="button"
        disabled={disabled}
      >
        <Icon size={16} />
      </button>
    );
  }),
);

ToolbarButton.displayName = 'ToolbarButton';
