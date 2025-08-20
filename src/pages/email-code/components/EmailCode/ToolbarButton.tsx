import { Button, Tooltip } from '@antd';
import { FC, memo } from 'react';
import classnames from 'classnames';
import styles from './index.less';

interface ToolbarButtonProps {
  disabled?: boolean;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  Icon: React.ElementType;
}

export const ToolbarButton: FC<ToolbarButtonProps> = memo(({ disabled, active, onClick, title, Icon }) => {
  return (
    <Tooltip title={title}>
      <Button className={classnames({ [styles.buttonActive as string]: active })} disabled={disabled} onClick={onClick} size="small" type="text">
        <Icon size={16} />
      </Button>
    </Tooltip>
    // <button
    //   className={`p-2 rounded transition-colors ${
    //     disabled ? 'text-gray-300 cursor-not-allowed' : active ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' : 'text-gray-600 hover:bg-gray-100'
    //   }`}
    //   onClick={disabled ? undefined : onClick}
    //   title={title}
    //   type="button"
    //   disabled={disabled}
    // >

    // </button>
  );
});
