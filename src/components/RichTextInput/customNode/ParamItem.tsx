import { ObjectIcon } from '@/assets/icon';
import { Editor, NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import React, { useCallback } from 'react';
import { _nameKey, decodeExtraData } from '../utils';
import styles from './index.less';

export type ParamClickData = {
  _key: string;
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
  const { _key = '', _extra = {} } = node.attrs;
  const extraData = decodeExtraData(_extra);
  const showName = extraData[_nameKey] || _key;

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();

      onParamClick?.({
        _key,
        _extra: decodeExtraData(_extra),
        updateAttributes,
        editor,
        getPos,
      });
    },
    [_key, _extra, updateAttributes, editor, getPos, onParamClick],
  );

  return (
    <NodeViewWrapper as="span" className={styles.paramItem} ref={ref} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <ObjectIcon />
      {showName}
    </NodeViewWrapper>
  );
});

export const createParamItemWithClick = (onParamClick?: ParamItemProps['onParamClick']) => {
  return React.memo((props: NodeViewProps) => <ParamItem {...props} editor={props.editor} onParamClick={onParamClick} />);
};

export default ParamItem;
