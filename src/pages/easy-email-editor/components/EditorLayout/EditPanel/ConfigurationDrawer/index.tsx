import { useEditorProps, useFocusIdx } from 'easy-email-editor';
import { Tabs } from '@antd';

import { SourceCodePanel } from './SourceCodePanel';
import { ConfigurationPanel } from './ConfigurationPanel';

export const ConfigurationDrawer = ({
  showSourceCode,
  jsonReadOnly,
  mjmlReadOnly,
}: {
  showSourceCode: boolean;
  jsonReadOnly: boolean;
  mjmlReadOnly: boolean;
}) => {
  const { focusIdx } = useFocusIdx();
  const { height } = useEditorProps();

  const visible = Boolean(focusIdx);

  if (!visible) {
    return null;
  }

  const tabItems = [
    {
      key: 'configuration',
      label: 'Configuration',
      children: <ConfigurationPanel />,
    },
    {
      key: 'sourcecode',
      label: 'Source Code',
      children: <SourceCodePanel jsonReadOnly={jsonReadOnly} mjmlReadOnly={mjmlReadOnly} />,
    },
  ];

  // 根据showSourceCode参数决定显示哪些tabs
  const filteredTabItems = showSourceCode ? tabItems : tabItems.slice(0, 1);

  return (
    <div
      style={{
        width: '100%',
        height: height,
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Tabs
        defaultActiveKey="configuration"
        items={filteredTabItems}
        size="small"
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        tabBarStyle={{
          margin: 0,
          padding: '0 16px',
          background: '#fafafa',
          borderBottom: '1px solid #e6e6e6',
        }}
      />
    </div>
  );
};
