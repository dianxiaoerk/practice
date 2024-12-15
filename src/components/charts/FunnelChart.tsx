import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { FunnelSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const FunnelChart = () => {
  const option: ComposeOption<FunnelSeriesOption> = {
    title: {
      text: '转化漏斗图',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c}%',
    },
    legend: {
      data: ['展现', '点击', '访问', '咨询', '订单'],
      top: '30',
    },
    series: [
      {
        name: '转化率',
        type: 'funnel',
        left: '10%',
        top: 60,
        bottom: 60,
        width: '80%',
        min: 0,
        max: 100,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
        },
        labelLine: {
          length: 10,
          lineStyle: {
            width: 1,
            type: 'solid',
          },
        },
        itemStyle: {
          borderColor: '#fff',
          borderWidth: 1,
        },
        emphasis: {
          label: {
            fontSize: 20,
          },
        },
        data: [
          { value: 100, name: '展现' },
          { value: 80, name: '点击' },
          { value: 60, name: '访问' },
          { value: 40, name: '咨询' },
          { value: 20, name: '订单' },
        ],
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="转化漏斗分析">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default FunnelChart;
