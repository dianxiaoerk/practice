import { ObjectIcon } from '@/assets/icon';
import { NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React from 'react';

/**
 * 参数节点组件
 * 用于在编辑器中显示自定义参数，包含图标和名称
 */
const ParamItem = React.forwardRef<HTMLSpanElement, NodeViewProps>((props, ref) => {
  const { node } = props;
  const { name = '默认内容' } = node.attrs;

  return (
    <NodeViewWrapper as="span" className="param-item" ref={ref}>
      <ObjectIcon />
      {name}
    </NodeViewWrapper>
  );
});

export default ParamItem;
