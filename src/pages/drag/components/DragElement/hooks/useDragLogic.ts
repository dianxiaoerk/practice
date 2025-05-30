import { useDrag } from 'react-dnd';
import { DragItemCallbacks, DragItemOptions, DragData, DragItemData, DragCollectedProps, DRAG_ATTRIBUTES } from '../types';

export function useDragLogic<T extends DragData>({
  type,
  index,
  data,
  callbacks,
  options,
}: {
  type: string;
  index: number;
  data: T;
  callbacks: DragItemCallbacks<T>;
  options: DragItemOptions;
}) {
  return useDrag<DragItemData, unknown, DragCollectedProps>({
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
      if (options.customCanDrag) {
        return options.customCanDrag(monitor);
      }

      const initialOffset = monitor.getInitialClientOffset();
      if (initialOffset) {
        const target = document.elementFromPoint(initialOffset.x, initialOffset.y) as HTMLElement;
        if (target) {
          const handleElement = target.closest(`[${DRAG_ATTRIBUTES.HANDLE}]`);
          if (!handleElement) return false;
          return handleElement.getAttribute(DRAG_ATTRIBUTES.HANDLE) === 'true';
        }
      }
      return false;
    },
    end: (_item) => {
      callbacks.onDragEnd?.(data);
    },
  });
}
