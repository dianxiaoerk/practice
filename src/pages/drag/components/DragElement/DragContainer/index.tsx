import React, { memo } from 'react';
import { DropTargetHookSpec, useDrop } from 'react-dnd';

type DragContainerProps<T> = Omit<DropTargetHookSpec<T, any, any>, 'accept'> & {
  type: string;
  children: React.ReactElement;
};

export const DragContainer = memo(<T,>({ children, type, ...props }: DragContainerProps<T>) => {
  const [, drop] = useDrop({
    accept: type,
    ...props,
  });

  return React.cloneElement(children, {
    ...children.props,
    ref: drop,
  });
});
