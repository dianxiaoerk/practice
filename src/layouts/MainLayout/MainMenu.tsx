import { getMainRouteMenu, useRouteFunc } from '@/routes';
import { Menu } from '@antd';
import { FC } from 'react';
import _ from 'lodash';

const mainMenuList = getMainRouteMenu();

export const MainMenu: FC = () => {
  const { navigate } = useRouteFunc();
  const items = mainMenuList.map((item) => ({
    key: item.path,
    label: item.name,
    // icon: <UserOutlined />,
  }));

  const { pathname } = window.location;
  const selectedKeys =
    _.filter(items, (item) => pathname.includes(item.key))[0]?.key || '';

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
