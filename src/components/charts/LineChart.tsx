import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { LineSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_STYLES } from './config';

const LineChart = () => {
  const option: ComposeOption<LineSeriesOption> = {
    title: {
      text: '折线图示例',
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
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default LineChart;
