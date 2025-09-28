import { useEditorProps, useFocusIdx } from 'easy-email-editor';
// import { Tabs } from '@antd';
import { Layout, Tabs } from '@arco-design/web-react';
import { SourceCodePanel } from './SourceCodePanel';
import { ConfigurationPanel } from './ConfigurationPanel';
import styles from '../index.less';
import { FullHeightOverlayScrollbars } from '../../FullHeightOverlayScrollbars';

const TabPane = Tabs.TabPane;

export const ConfigurationDrawer = () => {
  const { focusIdx } = useFocusIdx();
  const { height } = useEditorProps();

  const visible = Boolean(focusIdx);

  if (!visible) {
    return null;
  }

  return (
    <div
      style={{
        width: '100%',
        height: height,
        background: '#fff',
      }}
    >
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
          <TabPane key="2" title={'Configuration'}>
            <FullHeightOverlayScrollbars height={`calc(${height} - 60px)`}>
              <ConfigurationPanel />
            </FullHeightOverlayScrollbars>
          </TabPane>
          <TabPane key="1" title={'Source Code'}>
            <SourceCodePanel jsonReadOnly={false} mjmlReadOnly={false} />
          </TabPane>
        </Tabs>
      </Layout.Sider>
    </div>
  );
};
