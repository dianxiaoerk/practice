import { FC, ReactNode } from 'react';
import { Dropdown } from '@antd';
import { MoreOutlined } from '@ant-design/icons';
import { ToolbarButton } from './ToolbarButton';
import styles from './index.less';

export interface OverflowMenuItem {
  key: string;
  element: ReactNode;
  priority: number; // 优先级，数字越小越重要，越晚被隐藏
}

export interface OverflowMenuProps {
  items: OverflowMenuItem[];
  className?: string;
}

export const OverflowMenu: FC<OverflowMenuProps> = ({ items, className }) => {
  if (items.length === 0) {
    return null;
  }

  const dropdownItems = items
    .map((item) => ({
      key: item.key,
      label: (
        <div
          className={styles.overflowMenuItem}
          onClick={(e) => {
            // 阻止事件冒泡，防止关闭父下拉框
            e.stopPropagation();
          }}
        >
          {item.element}
        </div>
      ),
    }))
    .filter((item) => !item.key.includes('divider'));

  return (
    <Dropdown
      menu={{
        items: dropdownItems,
        // 禁用点击菜单项自动关闭
        selectable: false,
      }}
      trigger={['click']}
      placement="bottomRight"
      overlayClassName={styles.overflowMenuDropdown}
      // 阻止点击菜单区域时自动关闭
      onOpenChange={(_open) => {
        // 只处理手动打开/关闭，不处理点击菜单项的关闭
      }}
    >
      <div className={className}>
        <ToolbarButton title="更多工具" Icon={MoreOutlined} />
      </div>
    </Dropdown>
  );
};
