import { useDrop } from 'react-dnd';
import { DragData, DragItemCallbacks, DragItemData, DragItemOptions } from '../types';

export function useDropLogic<T extends DragData>({
  type,
  index,
  moveItem,
  callbacks,
}: {
  type: string;
  index: number;
  moveItem: (from: number, to: number) => void;
  callbacks: DragItemCallbacks<T>;
  options: DragItemOptions;
}) {
  return useDrop({
    accept: type,
    hover: (item: DragItemData) => {
      if (item.index === index) return;
      callbacks.onHover?.(item.index, index);
    },
    drop: (item: DragItemData) => {
      if (item.index === index) return;
      moveItem(item.index, index);
    },
  });
}
