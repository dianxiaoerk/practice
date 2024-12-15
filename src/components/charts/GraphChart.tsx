import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { GraphSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';

import { CHART_STYLES } from './config';

interface GraphNode {
  name: string;
  category: number;
  symbolSize: number;
  draggable: boolean;
}

interface GraphEdge {
  source: string;
  target: string;
}

const GraphChart = () => {
  const option: ComposeOption<GraphSeriesOption> = {
    title: {
      text: '依赖关系图',
      left: 'center',
    },
    tooltip: {},
    legend: {
      data: ['核心依赖', '开发依赖'],
      bottom: 0,
      left: 'center',
      type: 'scroll',
    },
    animationDurationUpdate: 1500,
    animationEasingUpdate: 'quinticInOut' as const,
    series: [
      {
        type: 'graph' as const,
        layout: 'force' as const,
        force: {
          repulsion: 100,
          edgeLength: 100,
        },
        roam: true,
        label: {
          show: true,
        },
        data: [
          {
            name: 'React',
            category: 0,
            symbolSize: 50,
            draggable: true,
          },
          {
            name: 'TypeScript',
            category: 0,
            symbolSize: 40,
            draggable: true,
          },
          {
            name: 'Webpack',
            category: 1,
            symbolSize: 40,
            draggable: true,
          },
          {
            name: 'ESLint',
            category: 1,
            symbolSize: 30,
            draggable: true,
          },
          {
            name: 'Babel',
            category: 1,
            symbolSize: 30,
            draggable: true,
          },
        ] as GraphNode[],
        categories: [{ name: '核心依赖' }, { name: '开发依赖' }],
        edges: [
          {
            source: 'React',
            target: 'TypeScript',
          },
          {
            source: 'TypeScript',
            target: 'Webpack',
          },
          {
            source: 'TypeScript',
            target: 'ESLint',
          },
          {
            source: 'Webpack',
            target: 'Babel',
          },
        ] as GraphEdge[],
        lineStyle: {
          color: 'source',
          curveness: 0.3,
        },
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="依赖关系分析">
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default GraphChart;
