import { ObjectIcon } from '@/assets/icon';
import { NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React from 'react';

export type ParamItemProps = NodeViewProps & {
  onParamClick?: (data: {
    content: string;
    name: string;
    extraData: Record<string, any>;
    updateAttributes: (attrs: Record<string, any>) => void;
  }) => void;
};

/**
 * 参数节点组件
 * 用于在编辑器中显示自定义参数，包含图标和名称
 */
const ParamItem = React.forwardRef<HTMLSpanElement, ParamItemProps>((props, ref) => {
  const { node, updateAttributes, onParamClick } = props;
  const { content = '', name = '默认内容', ['extra-data']: extraData = {} } = node.attrs;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onParamClick?.({
      content,
      name,
      extraData,
      updateAttributes,
    });
  };

  return (
    <NodeViewWrapper as="span" className="param-item" ref={ref} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <ObjectIcon />
      {name}
    </NodeViewWrapper>
  );
});

/**
 * 创建带有点击事件的参数节点组件
 * @param onParamClick 点击回调
 * @returns 包装后的组件
 */
export const createParamItemWithClick = (onParamClick?: ParamItemProps['onParamClick']) => {
  return React.memo((props: NodeViewProps) => <ParamItem {...props} onParamClick={onParamClick} />);
};

export default ParamItem;
