import { FC, useCallback } from 'react';
import { debounce } from 'lodash';

import styles from './components/index.less';
import { Form } from '@antd';
import { useGetPanelConfigList, useAttributeConfigs } from './hooks';

// 默认配置面板
const DefaultPanel: FC<{ blockType: string }> = ({ blockType }) => {
  return (
    <div style={{ padding: '16px' }}>
      <h3>{blockType} 设置</h3>
      <p>这里是 {blockType} 类型的配置选项</p>
    </div>
  );
};

export const AttributePanel: FC = () => {
  const { focusIdx, focusBlock, renderPanelSetting, handleChangeAttribute } = useAttributeConfigs();
  const getPanelConfigList = useGetPanelConfigList();

  // 创建防抖版本的handleChangeAttribute函数
  const debouncedHandleChangeAttribute = useCallback(
    debounce((name: string, value: any) => {
      handleChangeAttribute(name, value);
    }, 300),
    [handleChangeAttribute],
  );

  // 如果没有选中的块，不显示任何内容
  if (!focusIdx || !focusBlock) {
    return null;
  }

  const panelConfigList = getPanelConfigList(focusBlock);

  const initialValues = {
    ...focusBlock?.attributes,
    ...focusBlock?.data?.value,
  };

  return (
    <div className={styles.attributePanelContainer}>
      <div className={styles.attributePanelHeader}>当前选中: {focusBlock?.type}</div>
      <Form
        layout="vertical"
        initialValues={initialValues}
        key={focusBlock?.type}
        onValuesChange={(changedValues, allValues) => {
          const name = Object.keys(changedValues)[0];
          if (!name) return;
          debouncedHandleChangeAttribute(name, allValues[name]);
        }}
      >
        {panelConfigList?.length ? renderPanelSetting(panelConfigList, focusBlock!) : <DefaultPanel blockType={focusBlock?.type} />}
      </Form>
    </div>
  );
};
