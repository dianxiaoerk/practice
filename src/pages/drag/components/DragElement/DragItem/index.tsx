import React, { memo, useRef, useCallback } from 'react';
import { isEqual } from 'lodash';
import { DragItemProps, DragData } from '../types';
import { findHandleElements, injectHandleRefs } from '../utils';
import { DRAG_CONFIG } from '../config';
import { DRAG_ATTRIBUTES, DEFAULT_OPTIONS } from '../types';
import { useDragLogic } from '../hooks/useDragLogic';
import { useDropLogic } from '../hooks/useDropLogic';

function DragItemComponent<T extends DragData>({
  data,
  children,
  type = DRAG_CONFIG.DEFAULT_TYPE,
  index,
  moveItem,
  options = DEFAULT_OPTIONS,
  callbacks = {},
}: DragItemProps<T>) {
  // 参数验证
  if (!React.isValidElement(children)) {
    throw new Error('DragItem: children must be a valid React element');
  }

  if (index < 0) {
    console.warn('DragItem: index should not be negative');
  }

  const handleRefs = useRef<(HTMLElement | null)[]>([]);
  const dropRef = useRef<any>(null);

  // 查找拖拽句柄和容器元素
  const handleDragElements = findHandleElements(children, DRAG_ATTRIBUTES.HANDLE);
  const handleDropElements = findHandleElements(children, DRAG_ATTRIBUTES.WRAPPER);

  // 使用自定义 hooks
  const [, dragRef] = useDragLogic({
    type,
    index,
    data,
    callbacks,
    options,
  });

  const [, dropTarget] = useDropLogic<T>({
    type,
    index,
    moveItem,
    callbacks,
    options,
  });

  // 合并拖放引用
  const dragDropRef = useCallback(
    (node: HTMLElement | null) => {
      dropRef.current = node;
      handleDragElements.length && dragRef(node);
      handleDropElements.length && dropTarget(node);
    },
    [dragRef, dropTarget, handleDragElements, handleDropElements],
  );

  // 创建带有拖拽和放置功能的元素
  const dragDropElement = React.cloneElement(children, {
    ref: dragDropRef,
  });

  // 注入拖拽句柄引用
  return injectHandleRefs(dragDropElement, handleRefs, 0);
}

// 优化的 compareProps 函数
const compareProps = <T extends DragData>(prevProps: DragItemProps<T>, nextProps: DragItemProps<T>) => {
  // 先比较基本类型
  if (prevProps.index !== nextProps.index || prevProps.type !== nextProps.type) {
    return false;
  }

  // 再比较对象类型
  return (
    isEqual(prevProps.data, nextProps.data) &&
    isEqual(prevProps.options, nextProps.options) &&
    isEqual(prevProps.callbacks, nextProps.callbacks) &&
    isEqual(prevProps.style, nextProps.style)
  );
};

export const DragItem = memo(DragItemComponent, compareProps) as typeof DragItemComponent;
