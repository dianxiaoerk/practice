import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { FunnelSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';

import { CHART_STYLES } from './config';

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
      type: 'scroll',
      data: ['展现', '点击', '访问', '咨询', '订单'],
      bottom: 0,
      left: 'center',
      width: '80%',
      pageButtonPosition: 'end',
      padding: [5, 10],
      itemGap: 20,
      pageIconColor: '#999',
      pageIconInactiveColor: '#ccc',
      pageIconSize: 15,
      pageTextStyle: {
        color: '#666',
      },
      borderWidth: 0,
      splitLine: {
        show: false,
      },
    },
    series: [
      {
        name: '转化率',
        type: 'funnel',
        left: '10%',
        top: 30,
        bottom: 40,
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
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default FunnelChart;
