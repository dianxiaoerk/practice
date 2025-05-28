import { ComponentProps } from 'react';

export * from './DragItem';
export * from './DragContainer';

import { DragItem } from './DragItem';
import { DragContainer } from './DragContainer';

type UseSortElementConfigParams = {
  type?: string;
};

export const useSortElementConfig = ({ type = 'drag' }: UseSortElementConfigParams) => {
  const WrappedDragItem = (props: Omit<ComponentProps<typeof DragItem>, 'type'>) => <DragItem {...props} type={type} />;

  const WrappedDragContainer = (props: Omit<ComponentProps<typeof DragContainer>, 'type'>) => <DragContainer {...props} type={type} />;
  return {
    DragItem: WrappedDragItem,
    DragContainer: WrappedDragContainer,
  };
};
