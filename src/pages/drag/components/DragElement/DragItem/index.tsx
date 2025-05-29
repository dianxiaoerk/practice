import React, { memo, useRef, useCallback, useMemo } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { isEqual } from 'lodash';
import { DragItemProps, DragData, DragItemData, DragCollectedProps } from '../types';
import { findHandleElements, injectHandleRefs } from '../utils';
import { DRAG_CONFIG } from '../config';

function DragItemComponent<T extends DragData>({
  data,
  children,
  type = DRAG_CONFIG.DEFAULT_TYPE,
  index,
  moveItem,
  style,
  options = {
    allowHorizontal: true,
  },
  callbacks = {},
}: DragItemProps<T>) {
  const handleRefs = useRef<(HTMLElement | null)[]>([]);
  const dropRef = useRef<any>(null);

  // 合并配置和选项
  const mergedOptions = useMemo(
    () => ({
      ...DRAG_CONFIG.DRAG_OPTIONS,
      ...options,
    }),
    [options],
  );

  // 合并样式
  const mergedStyles = useMemo(
    () => ({
      dragging: {
        ...DRAG_CONFIG.STYLE.DRAGGING,
        ...style?.dragging,
      },
      handle: {
        ...DRAG_CONFIG.STYLE.HANDLE,
        ...style?.handle,
      },
      dropTarget: {
        ...DRAG_CONFIG.STYLE.DROP_TARGET,
        ...style?.dropTarget,
      },
    }),
    [style],
  );

  // 查找拖拽句柄元素
  const handleElements = useMemo(() => findHandleElements(children), [children]);

  // 初始化拖拽
  const [{ isDragging }, dragRef] = useDrag<DragItemData, unknown, DragCollectedProps>({
    type,
    item: () => {
      callbacks.onDragStart?.(data);
      return { index, data, type };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
      canDrag: monitor.canDrag(),
      itemType: monitor.getItemType(),
    }),
    canDrag: (monitor) => {
      // 获取鼠标初始位置
      const initialOffset = monitor.getInitialClientOffset();
      // 使用getInitialClientOffset获取鼠标位置下的元素
      if (initialOffset) {
        const target = document.elementFromPoint(initialOffset.x, initialOffset.y) as HTMLElement;

        if (target) {
          const handleElement = target.closest('[data-handle]');
          // 根据handle元素决定是否允许拖拽
          if (!handleElement) return false;
          return handleElement.getAttribute('data-handle') === 'true';
        }
      }

      return false;
    },
    end: (_item) => {
      callbacks.onDragEnd?.(data);
    },
  });

  // 初始化放置
  const [, dropTarget] = useDrop({
    accept: type,
    hover: useCallback(
      (item: DragItemData) => {
        if (item.index === index) return;

        // 检查拖拽方向限制
        if (!mergedOptions.allowHorizontal && !mergedOptions.allowVertical) {
          return;
        }

        // hover时只触发回调，不更新实际数据
        callbacks.onHover?.(item.index, index);
      },
      [index, mergedOptions, callbacks],
    ),
    drop: useCallback(
      (item: DragItemData) => {
        if (item.index === index) return;

        // 在drop时才执行实际的更新操作
        moveItem(item.index, index);
      },
      [index, moveItem],
    ),
  });

  // 合并拖放引用
  const dragDropRef = useCallback(
    (node: HTMLElement | null) => {
      dropRef.current = node;
      dragRef(node);
      dropTarget(node);
    },
    [dragRef, dropTarget],
  );

  // 创建带有拖拽和放置功能的元素
  const dragDropElement = React.cloneElement(children, {
    ref: dragDropRef,
    style: {
      ...children.props.style,
      ...(isDragging ? mergedStyles.dragging : {}),
      cursor: handleElements.length > 0 ? 'default' : 'move',
    },
  });

  // 注入拖拽句柄引用
  const elementWithHandles = injectHandleRefs(dragDropElement, handleRefs, 0);

  return elementWithHandles;
}

const compareProps = <T extends DragData>(prevProps: DragItemProps<T>, nextProps: DragItemProps<T>) => {
  // 优化重渲染判断
  if (!isEqual(prevProps.data, nextProps.data) || prevProps.index !== nextProps.index || prevProps.type !== nextProps.type) {
    return false;
  }

  // 检查options和callbacks的变化
  if (!isEqual(prevProps.options, nextProps.options) || !isEqual(prevProps.callbacks, nextProps.callbacks)) {
    return false;
  }

  return true;
};

export const DragItem = memo(DragItemComponent, compareProps) as typeof DragItemComponent;
