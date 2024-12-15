import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { PieSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const PieChart = () => {
  const option: ComposeOption<PieSeriesOption> = {
    title: {
      text: '访问来源',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      left: 'left',
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 1048, name: '搜索引擎' },
          { value: 735, name: '直接访问' },
          { value: 580, name: '邮件营销' },
          { value: 484, name: '联盟广告' },
          { value: 300, name: '视频广告' },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="访问来源分布">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default PieChart;
