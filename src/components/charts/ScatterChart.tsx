import { Card } from '@antd';
import type { CallbackDataParams } from 'echarts/types/dist/shared';
import { useScatterChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

interface ScatterDataItem {
  value: [number, number, number];
}

const ScatterChart = () => {
  const data: ScatterDataItem[] = Array.from({ length: 50 }, () => ({
    value: [Math.round(Math.random() * 100), Math.round(Math.random() * 100), Math.round(Math.random() * 100)],
  }));

  const option = {
    title: {
      text: '散点图示例',
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: CallbackDataParams) => {
        if (!Array.isArray(params.value)) return '';
        return `x: ${params.value[0]}<br/>y: ${params.value[1]}<br/>size: ${params.value[2]}`;
      },
    },
    xAxis: {
      type: 'value',
      name: 'X轴',
    },
    yAxis: {
      type: 'value',
      name: 'Y轴',
    },
    series: [
      {
        type: 'scatter' as const,
        symbolSize: (data: number[]) => (data?.[2] ?? 0) / 3,
        data,
        emphasis: {
          focus: 'series' as const,
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.3)',
          },
        },
      },
    ],
  };

  const chartRef = useScatterChart(option);

  return (
    <Card title="散点分布图">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default ScatterChart;
