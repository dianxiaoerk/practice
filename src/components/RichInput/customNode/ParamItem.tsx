import { ObjectIcon } from '@/assets/icon';
import { NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React from 'react';
import styles from '../index.less';

const ParamItem = React.forwardRef<HTMLSpanElement, NodeViewProps>(
  (
    {
      node,
      // updateAttributes, deleteNode
    },
    ref,
  ) => {
    const { content = '默认内容', submitValue } = node.attrs;
    return (
      <NodeViewWrapper as="span" className={styles['param-item']} ref={ref} data-submit-value={submitValue}>
        <ObjectIcon />
        {content}
      </NodeViewWrapper>
    );
  },
);

export default ParamItem;
