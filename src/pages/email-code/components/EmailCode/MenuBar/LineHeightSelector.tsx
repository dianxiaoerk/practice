import { FC } from 'react';
import { Dropdown } from '@antd';
import { ToolbarButton } from './ToolbarButton';
import { LineHeightOutlined } from '@ant-design/icons';
import { MenuProps } from '@antd';
import { CommonBarProps } from './type';
import { useLineHeight } from './configs';

const LineHeightList = ['1.0', '1.5', '1.75', '2.0', '3.0'];

interface LineHeightSelectorProps extends CommonBarProps {}

export const LineHeightSelector: FC<LineHeightSelectorProps> = ({ editor }) => {
  const { setLineHeight } = useLineHeight(editor);
  const items: MenuProps['items'] = LineHeightList.map((item) => ({
    key: item,
    label: item,
  }));

  return (
    <Dropdown
      menu={{
        items,
        onClick: ({ key }) => {
          setLineHeight(key);
        },
      }}
      placement="bottom"
      trigger={['click']}
    >
      <ToolbarButton title={'行间距'} Icon={LineHeightOutlined} />
    </Dropdown>
  );
};
