import { Layout, Tabs } from '@arco-design/web-react';
import { useEditorProps } from 'easy-email-editor';

import styles from './index.less';
import { BlockLayer } from 'easy-email-extensions';
import { Blocks } from './Blocks';
import { FullHeightOverlayScrollbars } from '../FullHeightOverlayScrollbars';

const TabPane = Tabs.TabPane;

export const EditPanel = () =>
  //   {
  //   showSourceCode,
  //   jsonReadOnly,
  //   mjmlReadOnly,
  // }: {
  //   showSourceCode: boolean;
  //   jsonReadOnly: boolean;
  //   mjmlReadOnly: boolean;
  // }

  {
    const { height } = useEditorProps();

    return (
      <Layout.Sider
        className={styles.blocksPanel}
        style={{ paddingRight: 0, minWidth: 360 }}
        // collapsed={collapsed}
        collapsible
        trigger={null}
        breakpoint="xl"
        collapsedWidth={60}
        width={360}
      >
        <Tabs
          defaultActiveTab="2"
          style={{ width: '100%', padding: 0 }}
          renderTabHeader={(_, DefaultHeader) => (
            <div className={styles.largeTabsHeader}>
              <DefaultHeader />
            </div>
          )}
        >
          <TabPane key="2" title={'模块'}>
            <FullHeightOverlayScrollbars height={`calc(${height} - 60px)`}>
              <Blocks />
            </FullHeightOverlayScrollbars>
          </TabPane>
          <TabPane key="1" title={'层级'}>
            <FullHeightOverlayScrollbars height={`calc(${height} - 60px)`}>
              <div style={{ padding: 20 }}>
                <BlockLayer />
              </div>
            </FullHeightOverlayScrollbars>
          </TabPane>
        </Tabs>
      </Layout.Sider>
    );
  };
