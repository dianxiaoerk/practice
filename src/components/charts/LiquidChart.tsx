import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { TitleComponentOption } from 'echarts/components';
import { useLiquidChart } from './hooks/useChart';
import { CHART_STYLES } from './config';
import 'echarts-liquidfill';

interface LiquidOption {
  type: 'liquidFill';
  data: number[];
  radius: string;
  color: string[];
  backgroundStyle: { color: string };
  label: { fontSize: number; formatter: string };
  outline: { show: boolean };
}

type ECOption = ComposeOption<TitleComponentOption> & {
  series: LiquidOption[];
};

const LiquidChart = () => {
  const option: ECOption = {
    title: {
      text: '项目完成度',
      left: 'center',
    },
    series: [
      {
        type: 'liquidFill',
        data: [0.6, 0.5, 0.4],
        radius: '70%',
        color: ['#4fc08d', '#44d64a', '#33c762'],
        backgroundStyle: {
          color: '#fff',
        },
        label: {
          fontSize: 35,
          formatter: '60%',
        },
        outline: {
          show: false,
        },
      },
    ],
  };

  const chartRef = useLiquidChart(option);

  return (
    <Card title="项目进度">
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default LiquidChart;
