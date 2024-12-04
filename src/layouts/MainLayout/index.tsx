import { Layout, theme } from '@antd';
import React from 'react';
import { MainMenu } from './MainMenu';
// import { TimeType } from '@/constants';
// import { getEnumOptions } from '@/utils/enum';

const { Header, Content, Sider } = Layout;

const siderStyle: React.CSSProperties = {
  overflow: 'auto',
  height: '100vh',
  position: 'fixed',
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable',
};

export const MainLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  // const timeTypeOptions = getEnumOptions(TimeType, 'TIME.TYPE');

  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <Layout hasSider>
      <Sider style={siderStyle}>
        <div className="demo-logo-vertical" />
        <MainMenu />
      </Sider>
      <Layout style={{ marginInlineStart: 200 }}>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>{children}</Content>
      </Layout>
    </Layout>
  );
};
