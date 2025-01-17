import { ObjectIcon } from '@/assets/icon';
import { Editor, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React, { useCallback } from 'react';
import { _nameKey, decodeExtraData } from '../utils';

export type ParamClickData = {
  _key: string;
  _name?: string;
  _extra: Record<string, any>;
  updateAttributes: (attrs: Record<string, any>) => void;
  editor?: Editor;
  getPos?: () => number;
};

export type ParamItemProps = NodeViewProps & {
  onParamClick?: (data: ParamClickData) => void;
};

/**
 * 参数节点组件
 * 用于在编辑器中显示自定义参数，包含图标和名称
 */
const ParamItem = React.forwardRef<HTMLSpanElement, ParamItemProps>((props, ref) => {
  const { node, updateAttributes, onParamClick, editor, getPos } = props;
  const { _key = '', _name = '', _extra = {} } = node.attrs;
  const showName = _name || _extra[_nameKey] || '暂无内容';

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();

      onParamClick?.({
        _key,
        _name,
        _extra: decodeExtraData(_extra),
        updateAttributes,
        editor,
        getPos,
      });
    },
    [_key, _name, _extra, updateAttributes, editor, getPos, onParamClick],
  );

  return (
    <NodeViewWrapper as="span" className="param-item" ref={ref} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <ObjectIcon />
      {showName}
    </NodeViewWrapper>
  );
});

export const createParamItemWithClick = (onParamClick?: ParamItemProps['onParamClick']) => {
  return React.memo((props: NodeViewProps) => <ParamItem {...props} editor={props.editor} onParamClick={onParamClick} />);
};

export default ParamItem;
