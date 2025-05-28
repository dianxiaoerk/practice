import React, { memo, useRef, HTMLAttributes } from 'react';
import { useDrag, useDrop } from 'react-dnd';

interface DragHandleProps extends HTMLAttributes<HTMLElement> {
  'data-handle'?: boolean;
  ref?: React.Ref<HTMLElement>;
  style?: React.CSSProperties;
}

interface DragItemProps<T> {
  type: string;
  children: React.ReactElement<DragHandleProps>;
  data: T;
  index: number;
  moveItem: (dragIndex: number, hoverIndex: number) => void;
}

export const DragItem = memo(<T extends { id: number | string }>({ data, children, type = 'drag', index, moveItem }: DragItemProps<T>) => {
  const handleRefs = useRef<(HTMLElement | null)[]>([]);
  const dropRef = useRef<any>(null);

  // 查找所有handle元素
  const findHandleElements = (child: React.ReactElement<DragHandleProps>): React.ReactElement<DragHandleProps>[] => {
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

  const handleElements = findHandleElements(children);

  const [{ isDragging }, drag] = useDrag({
    type,
    item: { index, id: data.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: (monitor) => {
      if (handleElements.length === 0) return true;

      const event = monitor.getInitialClientOffset();
      if (!event) return false;

      return handleRefs.current.some((ref) => {
        if (!ref) return false;
        const rect = ref.getBoundingClientRect();
        return event.x >= rect.left && event.x <= rect.right && event.y >= rect.top && event.y <= rect.bottom;
      });
    },
  });

  const [, drop] = useDrop({
    accept: type,
    hover: (item: { index: number }) => {
      if (item.index === index) return;
      moveItem(item.index, index);
      item.index = index;
    },
  });

  const injectHandleRefs = (child: React.ReactElement<DragHandleProps>, handleIndex = 0): React.ReactElement<DragHandleProps> => {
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
          const element = injectHandleRefs(c as React.ReactElement<DragHandleProps>, currentHandleIndex);
          if (c.props['data-handle']) {
            currentHandleIndex++;
          }
          return element;
        }),
      });
    }

    return child;
  };

  const element = React.cloneElement<DragHandleProps>(children, {
    ref: (node: any) => {
      dropRef.current = node;
      drop(node);
      drag(node);
    },
    style: {
      ...children.props.style,
      opacity: isDragging ? 0.5 : 1,
    },
  });

  return injectHandleRefs(element);
});
