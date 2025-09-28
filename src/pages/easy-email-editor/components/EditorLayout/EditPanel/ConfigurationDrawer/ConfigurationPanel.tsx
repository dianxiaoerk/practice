import React from 'react';
import { useFocusIdx, useBlock } from 'easy-email-editor';
import { AttributePanel } from '../../../AttributePanel';

export function ConfigurationPanel() {
  const { focusIdx } = useFocusIdx();
  const { focusBlock } = useBlock();

  // 如果没有选中的块，显示提示信息
  if (!focusIdx || !focusBlock) {
    return (
      <div
        style={{
          height: '100%',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          color: '#999',
        }}
      >
        <p>请选择一个元素来配置其属性</p>
        <p style={{ fontSize: '12px', marginTop: '8px' }}>点击编辑器中的任意元素即可在此处显示配置选项</p>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', overflow: 'auto' }}>
      <AttributePanel />
    </div>
  );
}
