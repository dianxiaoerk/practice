import { HTMLAttributes, CSSProperties } from 'react';

// 基础拖拽数据类型
export interface DragData {
  id: number | string;
  [key: string]: any;
}

// 拖拽句柄属性
export interface DragHandleProps extends HTMLAttributes<HTMLElement> {
  'data-handle'?: boolean;
  ref?: React.Ref<HTMLElement>;
  style?: React.CSSProperties;
}

// 拖拽样式配置
export interface DragStyles {
  dragging?: CSSProperties;
  handle?: CSSProperties;
  dropTarget?: CSSProperties;
}

// 拖拽选项
export interface DragOptions {
  enablePreview?: boolean;
  allowHorizontal?: boolean;
  allowVertical?: boolean;
}

// 拖拽回调函数
export interface DragCallbacks<T extends DragData = DragData> {
  onDragStart?: (item: T) => void;
  onDragEnd?: (item: T) => void;
  onHover?: (dragIndex: number, hoverIndex: number) => void;
}

// 拖拽项属性
export interface DragItemProps<T extends DragData = DragData> {
  type: string;
  children: React.ReactElement<DragHandleProps>;
  data: T;
  index: number;
  moveItem: (dragIndex: number, hoverIndex: number) => void;
  className?: string;
  style?: DragStyles;
  options?: DragOptions;
  callbacks?: DragCallbacks<T>;
}

// 拖拽监视器收集的数据
export interface DragCollectedProps {
  isDragging: boolean;
  canDrag: boolean;
  itemType: string | symbol | null;
}

// 拖拽项数据
export interface DragItemData {
  index: number;
  id: number | string;
  type?: string;
}
