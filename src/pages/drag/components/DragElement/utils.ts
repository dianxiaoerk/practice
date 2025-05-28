import React from 'react';
import { DragHandleProps } from './types';

/**
 * 查找所有拖拽句柄元素
 */
export const findHandleElements = (child: React.ReactElement<DragHandleProps>): React.ReactElement<DragHandleProps>[] => {
  const results: React.ReactElement<DragHandleProps>[] = [];

  if (child.props['data-handle']) {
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
  child: React.ReactElement<DragHandleProps>,
  handleRefs: React.MutableRefObject<(HTMLElement | null)[]>,
  handleIndex = 0,
): React.ReactElement<DragHandleProps> => {
  if (child.props['data-handle']) {
    return React.cloneElement<DragHandleProps>(child, {
      ref: (el: HTMLElement | null) => {
        handleRefs.current[handleIndex] = el;
      },
      style: {
        ...child.props.style,
        cursor: 'move',
      },
    });
  }

  if (child.props.children) {
    let currentHandleIndex = handleIndex;
    return React.cloneElement<DragHandleProps>(child, {
      ...child.props,
      children: React.Children.map(child.props.children, (c) => {
        if (!React.isValidElement(c)) return c;
        const element = injectHandleRefs(c as React.ReactElement<DragHandleProps>, handleRefs, currentHandleIndex);
        if (c.props['data-handle']) {
          currentHandleIndex++;
        }
        return element;
      }),
    });
  }

  return child;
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
