import { HTMLAttributes, CSSProperties } from 'react';

// 基础拖拽数据类型
export interface DragData {
  [key: string]: any;
}

// 拖拽句柄属性
export interface DragHandleProps extends HTMLAttributes<HTMLElement> {
  ref?: React.Ref<HTMLElement>;
  style?: React.CSSProperties;
  [DRAG_ATTRIBUTES.HANDLE]?: boolean;
  [DRAG_ATTRIBUTES.WRAPPER]?: boolean;
}

// 拖拽样式配置
export interface DragItemStyleProps {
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
  style?: DragItemStyleProps;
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
  data: DragData;
  type?: string;
}

// 拖拽相关常量
export const DRAG_ATTRIBUTES = {
  HANDLE: 'data-drag',
  WRAPPER: 'data-drop',
} as const;

// 拖拽配置接口
export interface DragItemOptions {
  allowHorizontal?: boolean;
  allowVertical?: boolean;
  dragDelay?: number;
  dragTolerance?: number;
  customCanDrag?: (monitor: any) => boolean;
}

// 回调函数接口
export interface DragItemCallbacks<T> {
  onDragStart?: (data: T) => void;
  onDragEnd?: (data: T) => void;
  onHover?: (sourceIndex: number, targetIndex: number) => void;
  onDragEnter?: (data: T) => void;
  onDragLeave?: (data: T) => void;
  onIsDragging?: (isDragging: boolean) => void;
}

// 默认配置
export const DEFAULT_OPTIONS: DragItemOptions = {
  allowHorizontal: true,
  allowVertical: true,
  dragDelay: 0,
  dragTolerance: 3,
};
