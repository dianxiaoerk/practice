import { ObjectIcon } from '@/assets/icon';
import { NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React from 'react';
const ParamItem = React.forwardRef<HTMLSpanElement, NodeViewProps>(
  (
    {
      node,
      // updateAttributes, deleteNode
    },
    ref,
  ) => {
    const { name = '默认内容', value } = node.attrs;
    return (
      <NodeViewWrapper as="span" className={'param-item'} ref={ref} value={value}>
        <ObjectIcon />
        {name}
      </NodeViewWrapper>
    );
  },
);

export default ParamItem;
