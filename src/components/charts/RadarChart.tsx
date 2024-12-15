import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { RadarSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';

import { CHART_STYLES } from './config';

const RadarChart = () => {
  const option: ComposeOption<RadarSeriesOption> = {
    xAxis: undefined,
    yAxis: undefined,
    title: {
      text: '基础雷达图',
    },
    tooltip: {},
    legend: {
      data: ['预算分配', '实际开销'],
    },
    radar: {
      indicator: [
        { name: '销售', max: 10000 },
        { name: '管理', max: 25000 },
        { name: '技术', max: 35000 },
        { name: '客服', max: 45000 },
        { name: '研发', max: 45000 },
        { name: '市场', max: 35000 },
      ],
      splitNumber: 5,
      axisLine: {
        show: true,
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.2)',
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.2)',
        },
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)'],
        },
      },
      axisName: {
        color: '#666',
        backgroundColor: '#fff',
        padding: [3, 5],
      },
      axisLabel: {
        show: true,
        formatter: (value: number) => value / 1000 + 'k',
        showMinLabel: false,
      },
    },
    series: [
      {
        name: '预算 vs 开销',
        type: 'radar',
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: {
          borderWidth: 2,
        },
        lineStyle: {
          width: 2,
        },
        emphasis: {
          lineStyle: {
            width: 4,
          },
        },
        data: [
          {
            value: [8000, 19000, 28000, 35000, 42000, 28000],
            name: '预算分配',
          },
          {
            value: [9000, 22000, 30000, 38000, 40000, 30000],
            name: '实际开销',
          },
        ],
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="部门预算分析">
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default RadarChart;
