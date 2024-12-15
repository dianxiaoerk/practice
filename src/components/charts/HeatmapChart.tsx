import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { HeatmapSeriesOption } from 'echarts/charts';

import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const HeatmapChart = () => {
  const hours = [
    '12am',
    '1am',
    '2am',
    '3am',
    '4am',
    '5am',
    '6am',
    '7am',
    '8am',
    '9am',
    '10am',
    '11am',
    '12pm',
    '1pm',
    '2pm',
    '3pm',
    '4pm',
    '5pm',
    '6pm',
    '7pm',
    '8pm',
    '9pm',
    '10pm',
    '11pm',
  ];
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

  const data = days.map((day, dayIndex) => hours.map((hour, hourIndex) => [hourIndex, dayIndex, Math.round(Math.random() * 100)])).flat();

  const option: ComposeOption<HeatmapSeriesOption> = {
    title: {
      text: '访问量热力图',
      left: 'center',
    },
    tooltip: {
      position: 'top',
      formatter: (params: { value: number[] }) => {
        if (!params?.value) return '';
        const [hourIndex = 0, dayIndex = 0, value = 0] = params.value;
        return `${days[dayIndex]} ${hours[hourIndex]}<br />访问量: ${value}`;
      },
    },
    grid: {
      top: '60px',
    },
    xAxis: {
      type: 'category',
      data: hours,
      splitArea: {
        show: true,
      },
    },
    yAxis: {
      type: 'category',
      data: days,
      splitArea: {
        show: true,
      },
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '0',
    },
    series: [
      {
        name: '访问量',
        type: 'heatmap',
        data,
        label: {
          show: true,
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="访问量热力分布">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default HeatmapChart;
