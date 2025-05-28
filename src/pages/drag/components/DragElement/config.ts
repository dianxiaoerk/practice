import { CSSProperties } from 'react';

export const DRAG_CONFIG = {
  // 拖拽类型
  DEFAULT_TYPE: 'drag',

  // 动画配置
  ANIMATION: {
    DURATION: '0.2s',
    TIMING_FUNCTION: 'ease',
  },

  // 样式配置
  STYLE: {
    // 拖拽时的样式
    DRAGGING: {
      opacity: 0.5,
      transform: 'scale(1.02)',
      transition: 'all 0.2s ease',
    } as CSSProperties,

    // 可拖拽手柄的样式
    HANDLE: {
      cursor: 'move',
      userSelect: 'none',
    } as CSSProperties,

    // 拖拽目标的样式
    DROP_TARGET: {
      transition: 'all 0.2s ease',
    } as CSSProperties,
  },

  // 拖拽配置
  DRAG_OPTIONS: {
    // 是否启用拖拽预览
    ENABLE_PREVIEW: true,
    // 是否允许水平拖拽
    ALLOW_HORIZONTAL: true,
    // 是否允许垂直拖拽
    ALLOW_VERTICAL: true,
  },
};
