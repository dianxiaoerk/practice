import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { GaugeSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const GaugeChart = () => {
  const option: ComposeOption<GaugeSeriesOption> = {
    title: {
      text: '仪表盘示例',
    },
    tooltip: {
      formatter: '{a} <br/>{b} : {c}%',
    },
    series: [
      {
        name: '业务指标',
        type: 'gauge',
        progress: {
          show: true,
        },
        detail: {
          valueAnimation: true,
          formatter: '{value}%',
        },
        data: [
          {
            value: 78.6,
            name: '完成率',
          },
        ],
        axisLabel: {
          formatter: '{value}%',
        },
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="业务完成情况">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default GaugeChart;
