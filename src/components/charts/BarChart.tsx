import { useState } from 'react';
import { Card, Spin, App } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { BarSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_STYLES } from './config';

const BarChart = () => {
  const [loading] = useState(false);
  const { message } = App.useApp();

  const option: ComposeOption<BarSeriesOption> = {
    title: {
      text: '柱状图示例',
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
        <div ref={chartRef} style={CHART_STYLES.container} />
      </Spin>
    </Card>
  );
};

export default BarChart;
