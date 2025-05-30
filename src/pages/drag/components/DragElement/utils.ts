import React from 'react';
import { DragHandleProps, DRAG_ATTRIBUTES } from './types';

// 定义 DragAttribute 类型
type DragAttribute = (typeof DRAG_ATTRIBUTES)[keyof typeof DRAG_ATTRIBUTES];

/**
 * 查找所有拖拽句柄元素
 */
export const findHandleElements = (
  child: React.ReactElement<DragHandleProps>,
  customAttributes: DragAttribute = DRAG_ATTRIBUTES.HANDLE,
): React.ReactElement<DragHandleProps>[] => {
  const results: React.ReactElement<DragHandleProps>[] = [];

  if (child.props[customAttributes]) {
    results.push(child);
  }

  const childrenArray = React.Children.toArray(child.props.children);
  for (const c of childrenArray) {
    if (!React.isValidElement(c)) continue;
    results.push(...findHandleElements(c as React.ReactElement<DragHandleProps>));
  }

  return results;
};

/**
 * 注入拖拽句柄引用
 */
export const injectHandleRefs = (
  element: React.ReactElement,
  refs: React.MutableRefObject<(HTMLElement | null)[]>,
  index: number,
): React.ReactElement => {
  if (!element || !element.props) {
    return element;
  }

  const children = React.Children.toArray(element.props.children);
  const newChildren = children.map((child, i) => {
    if (!React.isValidElement(child)) {
      return child;
    }

    const isDragElement = child.props[DRAG_ATTRIBUTES.HANDLE] === true;

    return React.cloneElement(child as React.ReactElement<{ ref?: any; style?: any }>, {
      ref: (node: HTMLElement | null) => {
        refs.current[index + i] = node;
      },
      ...(isDragElement ? { style: { ...child.props.style, cursor: 'move' } } : {}),
    });
  });

  return React.cloneElement(element, {
    ...element.props,
    children: newChildren,
  });
};

/**
 * 检查是否可以拖拽
 */
export const checkCanDrag = (
  handleElements: React.ReactElement<DragHandleProps>[],
  handleRefs: React.MutableRefObject<(HTMLElement | null)[]>,
  event: { x: number; y: number } | null,
): boolean => {
  if (handleElements.length === 0) return true;
  if (!event) return false;

  return handleRefs.current.some((ref) => {
    if (!ref) return false;
    const rect = ref.getBoundingClientRect();
    return event.x >= rect.left && event.x <= rect.right && event.y >= rect.top && event.y <= rect.bottom;
  });
};
