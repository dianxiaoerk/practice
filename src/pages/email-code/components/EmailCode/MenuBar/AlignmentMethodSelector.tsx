import { FC, ReactNode } from 'react';
import { Dropdown, MenuProps } from '@antd';
import { ToolbarButton } from './ToolbarButton';
import { AlignLeftOutlined, AlignCenterOutlined, AlignRightOutlined } from '@ant-design/icons';
import { CommonBarProps } from './type';
import { useTextAlign } from './configs';
import styles from './index.less';

type AlignmentMethodSelectorProps = CommonBarProps;

const ItemWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <span
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      {children}
    </span>
  );
};

export const AlignmentMethodSelector: FC<AlignmentMethodSelectorProps> = ({ editor }) => {
  const { setTextAlign } = useTextAlign(editor);

  const items: MenuProps['items'] = [
    {
      label: (
        <ItemWrapper>
          <AlignLeftOutlined />
          左对齐
        </ItemWrapper>
      ),
      key: 'left',
    },
    {
      label: (
        <ItemWrapper>
          <AlignCenterOutlined />
          居中对齐
        </ItemWrapper>
      ),
      key: 'center',
    },
    {
      label: (
        <ItemWrapper>
          <AlignRightOutlined />
          右对齐
        </ItemWrapper>
      ),
      key: 'right',
    },
  ];

  return (
    <Dropdown
      menu={{
        items,
        onClick: ({ key }) => {
          setTextAlign(key);
        },
      }}
      placement="bottom"
      trigger={['click']}
    >
      <ToolbarButton className={styles.triangle} title={`对齐方式`} Icon={AlignLeftOutlined} />
    </Dropdown>
  );
};
