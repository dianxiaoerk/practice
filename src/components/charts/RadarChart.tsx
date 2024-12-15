import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { RadarSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const RadarChart = () => {
  const option: ComposeOption<RadarSeriesOption> = {
    title: {
      text: '基础雷达图',
    },
    tooltip: {},
    legend: {
      data: ['预算分配', '实际开销'],
    },
    radar: {
      indicator: [
        { name: '销售', max: 6000 },
        { name: '管理', max: 16000 },
        { name: '技术', max: 32000 },
        { name: '客服', max: 40000 },
        { name: '研发', max: 48000 },
        { name: '市场', max: 24000 },
      ],
      splitNumber: 4,
      axisName: {
        color: '#999',
        backgroundColor: '#fff',
        padding: [3, 5],
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)'],
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.2)',
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.2)',
        },
      },
    },
    series: [
      {
        name: '预算 vs 开销',
        type: 'radar',
        data: [
          {
            value: [4200, 13000, 20000, 32000, 45000, 18000],
            name: '预算分配',
          },
          {
            value: [5000, 14000, 28000, 31000, 42000, 21000],
            name: '实际开销',
          },
        ],
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="部门预算分析">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default RadarChart;
