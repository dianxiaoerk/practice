import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { TreeSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_CONTAINER_STYLE } from './constants';

const TreeChart = () => {
  const data = {
    name: '技术栈',
    children: [
      {
        name: '前端',
        children: [
          {
            name: '基础',
            children: [
              { name: 'HTML', value: 1500 },
              { name: 'CSS', value: 1200 },
              { name: 'JavaScript', value: 2000 },
            ],
          },
          {
            name: '框架',
            children: [
              { name: 'React', value: 3000 },
              { name: 'Vue', value: 2000 },
              { name: 'Angular', value: 1000 },
            ],
          },
          {
            name: '工具',
            children: [
              { name: 'Webpack', value: 1500 },
              { name: 'TypeScript', value: 2000 },
              { name: 'Git', value: 1000 },
            ],
          },
        ],
      },
      {
        name: '后端',
        children: [
          { name: 'Node.js', value: 2000 },
          { name: 'Python', value: 1500 },
          { name: 'Java', value: 3000 },
        ],
      },
    ],
  };

  const option: ComposeOption<TreeSeriesOption> = {
    title: {
      text: '技术栈树图',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}',
    },
    series: [
      {
        type: 'tree',
        data: [data],
        top: '10%',
        left: '8%',
        bottom: '8%',
        right: '8%',
        symbolSize: 7,
        label: {
          position: 'left',
          verticalAlign: 'middle',
          align: 'right',
        },
        leaves: {
          label: {
            position: 'right',
            verticalAlign: 'middle',
            align: 'left',
          },
        },
        emphasis: {
          focus: 'descendant',
        },
        expandAndCollapse: true,
        animationDuration: 550,
        animationDurationUpdate: 750,
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="技术栈分布">
      <div ref={chartRef} style={CHART_CONTAINER_STYLE} />
    </Card>
  );
};

export default TreeChart;
