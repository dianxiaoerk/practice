import { useState } from 'react';
import { Card, Spin, message } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { BarSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const BarChart = () => {
  const [loading] = useState(false);

  const option: ComposeOption<BarSeriesOption> = {
    title: {
      text: '柱状图示例',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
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
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'bar',
      },
    ],
  };

  const chartRef = useChart(option, {
    loading,
    theme: 'light',
    onError: (e) => {
      message.error(`图表加载失败: ${e.message}`);
    },
  });

  return (
    <Card title="基础柱状图">
      <Spin spinning={loading}>
        <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
      </Spin>
    </Card>
  );
};

export default BarChart;
