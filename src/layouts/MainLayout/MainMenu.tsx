import { getMainRouteMenu, useRouteFunc } from '@/routes';
import { Menu } from '@antd';
import { FC } from 'react';
import _ from 'lodash';
import { useIntl } from 'react-intl'; // added import statement

const mainMenuList = getMainRouteMenu();

export const MainMenu: FC = () => {
  const { navigate } = useRouteFunc();
  // 添加一个测试用的翻译文本
  const { formatMessage } = useIntl();

  const items = mainMenuList.map((item) => ({
    key: item.path,
    label: item.name || formatMessage({ id: 'test.message', defaultMessage: '这是一个测试消息' }),
    icon: item.meta?.icon ? <item.meta.icon /> : null,
  }));

  const { pathname } = window.location;
  const selectedKeys = _.filter(items, (item) => pathname.includes(item.key))[0]?.key || '';

  return (
    <Menu
      theme="dark"
      mode="inline"
      items={items}
      defaultSelectedKeys={[selectedKeys]}
      onSelect={(v) => {
        navigate(v.key);
      }}
    />
  );
};
