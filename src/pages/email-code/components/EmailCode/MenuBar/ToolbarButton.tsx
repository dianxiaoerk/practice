import { FC, memo, ElementType } from 'react';
import classnames from 'classnames';
import styles from './index.less';

interface ToolbarButtonProps {
  disabled?: boolean;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  Icon: ElementType;
}

export const ToolbarButton: FC<ToolbarButtonProps> = memo(({ disabled, active, onClick, title, Icon }) => {
  return (
    <button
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
});
