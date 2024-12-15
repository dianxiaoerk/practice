import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ComposeOption } from 'echarts/core';
import type { SeriesOption } from 'echarts/types/dist/shared';
import { theme } from '@antd';
import { useResizeObserver } from '@/hooks';
import 'echarts-liquidfill';

interface UseChartOptions {
  loading?: boolean;
  theme?: 'light' | 'dark';
  onError?: (e: Error) => void;
}

const { useToken } = theme;

export const useChart = (option: ComposeOption<SeriesOption>, { loading, theme = 'light', onError }: UseChartOptions = {}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts>();
  const { token } = useToken();

  // 使用 ResizeObserver 监听容器大小变化
  useResizeObserver(chartRef, (entries) => {
    const entry = entries[0];
    if (entry && chartInstance.current) {
      requestAnimationFrame(() => {
        chartInstance.current?.resize();
      });
    }
  });

  useEffect(() => {
    const cleanup = () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = undefined;
      }
    };

    if (!chartRef.current) return cleanup;

    try {
      if (!chartInstance.current) {
        chartInstance.current = echarts.init(chartRef.current, theme);
      }

      if (loading) {
        chartInstance.current.showLoading({
          text: '加载中...',
          maskColor: 'rgba(255, 255, 255, 0.8)',
          textColor: token.colorPrimary,
        });
      } else {
        chartInstance.current.hideLoading();
      }

      chartInstance.current.setOption(
        {
          ...option,
          backgroundColor: theme === 'dark' ? '#141414' : '#ffffff',
          textStyle: {
            color: theme === 'dark' ? '#ffffff' : '#000000',
          },
        },
        true,
      );

      return cleanup;
    } catch (e) {
      onError?.(e as Error);
      return cleanup;
    }
  }, [option, loading, theme, token.colorPrimary]);

  return chartRef;
};

// 特殊图表类型定义
type BaseOption = Omit<ComposeOption<SeriesOption>, 'series'>;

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
