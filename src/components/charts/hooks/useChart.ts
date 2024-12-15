import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ComposeOption } from 'echarts/core';
import type { SeriesOption } from 'echarts/types/dist/shared';
import { theme } from '@antd';
import { useResizeObserver } from '@/hooks';
import 'echarts-liquidfill';
import { BASE_CHART_CONFIG, getResponsiveConfig } from '../config';

// 图表配置选项接口
interface UseChartOptions {
  loading?: boolean; // 加载状态
  theme?: 'light' | 'dark'; // 主题模式
  onError?: (e: Error) => void; // 错误处理回调
}

const { useToken } = theme;

/**
 * 通用图表 Hook
 * @param option - ECharts 配置项
 * @param options - 图表选项（加载状态、主题等）
 * @returns HTMLDivElement 的 ref 引用
 */
export const useChart = (option: ComposeOption<SeriesOption>, { loading, theme = 'light', onError }: UseChartOptions = {}) => {
  const chartRef = useRef<HTMLDivElement>(null); // 图表容器引用
  const chartInstance = useRef<echarts.ECharts>(); // ECharts 实例引用
  const { token } = useToken(); // antd 主题 token

  // 使用 ResizeObserver 监听容器大小变化
  useResizeObserver(chartRef, (entries) => {
    const entry = entries[0];
    if (entry && chartInstance.current) {
      // 使用 setTimeout 延迟执行，避免在主进程中调用
      setTimeout(() => {
        if (chartInstance.current) {
          // 根据容器宽度更新图表配置
          chartInstance.current.setOption(getResponsiveConfig(entry.contentRect.width));
          chartInstance.current.resize();
        }
      }, 0);
    }
  });

  useEffect(() => {
    // 清理函数 - 销毁图表实例
    const cleanup = () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = undefined;
      }
    };

    if (!chartRef.current) return cleanup;

    try {
      // 使用 setTimeout 延迟初始化
      setTimeout(() => {
        if (!chartInstance.current && chartRef.current) {
          // 初始化图表实例
          chartInstance.current = echarts.init(chartRef.current, theme);
          // 设置图表配置
          chartInstance.current.setOption({
            ...BASE_CHART_CONFIG, // 基础配置
            ...option, // 自定义配置
            backgroundColor: theme === 'dark' ? '#141414' : '#ffffff', // 主题背景色
            textStyle: {
              color: theme === 'dark' ? '#ffffff' : '#000000', // 主题文字颜色
            },
          });
        }
      }, 0);

      return cleanup;
    } catch (e) {
      onError?.(e as Error);
      return cleanup;
    }
  }, [option, loading, theme, token.colorPrimary]); // 依赖项变化时重新初始化

  return chartRef;
};

// 特殊图表类型定义
type BaseOption = Omit<ComposeOption<SeriesOption>, 'series'>;

// 水球图配置接口
interface LiquidChartOption extends BaseOption {
  series: Array<{
    type: 'liquidFill';
    data: number[];
    radius?: string;
    color?: string[];
    backgroundStyle?: { color: string };
    label?: { fontSize: number; formatter: string };
    outline?: { show: boolean };
  }>;
}

// 散点图配置接口
interface ScatterChartOption extends BaseOption {
  series: Array<{
    type: 'scatter';
    symbolSize?: ((data: number[]) => number) | number;
    data: Array<{ value: [number, number, number] }>;
    emphasis?: {
      focus?: 'series';
      itemStyle?: {
        shadowBlur?: number;
        shadowColor?: string;
      };
    };
  }>;
}

// 特殊图表 hooks
export const useLiquidChart = (option: LiquidChartOption) => useChart(option as ComposeOption<SeriesOption>);
export const useScatterChart = (option: ScatterChartOption) => useChart(option as ComposeOption<SeriesOption>);
