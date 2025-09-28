import { Card, Layout } from '@arco-design/web-react';
import { useEditorProps } from 'easy-email-editor';
import React from 'react';
import styles from './index.less';

import { ExtensionProps, ExtensionProvider, InteractivePrompt, MergeTagBadgePrompt } from 'easy-email-extensions';
import { EditPanel } from './EditPanel';
import { ConfigurationDrawer } from './EditPanel/ConfigurationDrawer';

export const EditorLayout: React.FC<ExtensionProps> = (props) => {
  const { height: containerHeight } = useEditorProps();
  const { categories = [] } = props;

  return (
    <ExtensionProvider {...props} categories={categories}>
      <Card
        style={{ padding: 0 }}
        bodyStyle={{
          padding: 0,
          height: containerHeight,
          overflow: 'hidden',
        }}
      >
        <Layout
          className={styles.standardLayout}
          style={{
            display: 'flex',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <EditPanel />
          <Layout style={{ height: containerHeight, flex: 1 }}>{props.children}</Layout>
          <Layout.Sider
            style={{
              height: containerHeight,
              minWidth: 300,
              maxWidth: 350,
              width: 350,
            }}
          >
            <ConfigurationDrawer />
          </Layout.Sider>
        </Layout>
      </Card>
      <InteractivePrompt />
      <MergeTagBadgePrompt />
    </ExtensionProvider>
  );
};
