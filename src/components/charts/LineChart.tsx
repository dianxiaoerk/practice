import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { LineSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const LineChart = () => {
  const option: ComposeOption<LineSeriesOption> = {
    title: {
      text: '折线图示例',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '销量',
        data: [150, 230, 224, 218, 135, 147, 260],
        type: 'line',
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="基础折线图">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default LineChart;
