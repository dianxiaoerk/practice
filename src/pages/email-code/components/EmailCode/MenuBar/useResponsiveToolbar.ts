import { useState, useEffect, useRef, ReactNode } from 'react';
import { OverflowMenuItem } from './OverflowMenu';

export interface ToolbarItem {
  key: string;
  element: ReactNode;
  priority: number; // 优先级，数字越小越重要（越晚被隐藏）
  width?: number; // 预估宽度，用于计算
}

export interface UseResponsiveToolbarResult {
  visibleItems: ToolbarItem[];
  overflowItems: OverflowMenuItem[];
  containerRef: React.RefObject<HTMLDivElement>;
}

export const useResponsiveToolbar = (
  items: ToolbarItem[],
  extraWidth: number = 100, // 为"更多"按钮和间距预留的空间
): UseResponsiveToolbarResult => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<ToolbarItem[]>(items);
  const [overflowItems, setOverflowItems] = useState<OverflowMenuItem[]>([]);

  useEffect(() => {
    const calculateVisibleItems = () => {
      if (!containerRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const availableWidth = containerWidth - extraWidth;

      // 按优先级排序（优先级高的先显示，优先级低的先隐藏）
      const sortedItems = [...items].sort((a, b) => a.priority - b.priority);

      let totalWidth = 0;
      const visible: ToolbarItem[] = [];
      const overflow: OverflowMenuItem[] = [];

      // 预估每个工具按钮的宽度（包括间距）
      const estimatedItemWidth = 33; // 28px + 8px margin

      for (const item of sortedItems) {
        const itemWidth = item.width || estimatedItemWidth;

        if (totalWidth + itemWidth <= availableWidth) {
          visible.push(item);
          totalWidth += itemWidth;
        } else {
          overflow.push({
            key: item.key,
            element: item.element,
            priority: item.priority,
          });
        }
      }

      // 按原始顺序重新排序可见项
      const orderedVisible = items.filter((item) => visible.some((v) => v.key === item.key));

      // 智能处理分隔符：移除连续的分隔符和首尾的分隔符
      const cleanedVisible = orderedVisible.reduce((acc, item, index) => {
        const isDivider = item.key.includes('divider');

        if (isDivider) {
          // 如果是第一个或最后一个元素，跳过分隔符
          if (index === 0 || index === orderedVisible.length - 1) {
            return acc;
          }

          // 如果前一个添加的元素也是分隔符，跳过当前分隔符
          const lastAdded = acc[acc.length - 1];
          if (lastAdded && lastAdded.key.includes('divider')) {
            return acc;
          }
        }

        acc.push(item);
        return acc;
      }, [] as ToolbarItem[]);

      // 按优先级顺序排序溢出项（保持原有顺序）
      const orderedOverflow = items
        .filter((item) => overflow.some((o) => o.key === item.key))
        .map((item) => ({
          key: item.key,
          element: item.element,
          priority: item.priority,
        }));

      setVisibleItems(cleanedVisible);
      setOverflowItems(orderedOverflow);
    };

    const resizeObserver = new ResizeObserver(calculateVisibleItems);

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // 初始计算
    calculateVisibleItems();

    return () => {
      resizeObserver.disconnect();
    };
  }, [items, extraWidth]);

  return {
    visibleItems,
    overflowItems,
    containerRef,
  };
};
