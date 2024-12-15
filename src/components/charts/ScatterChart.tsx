import { Card } from '@antd';

import { useScatterChart } from './hooks/useChart';
import { CHART_STYLES } from './config';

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
    xAxis: {
      type: 'value',
      data: [],
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      min: 0,
      max: 100,
    },
    yAxis: {
      type: 'value',
      data: [],
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
        },
      },
      min: 0,
      max: 100,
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
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default ScatterChart;
