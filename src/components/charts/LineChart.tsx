import { Card } from '@antd';
import type { ComposeOption } from 'echarts/core';
import type { LineSeriesOption } from 'echarts/charts';
import { useChart } from './hooks/useChart';
import { CHART_STYLES } from './config';

const LineChart = () => {
  const option: ComposeOption<LineSeriesOption> = {
    title: {
      text: '折线图示例',
    },
    tooltip: {
      trigger: 'axis', // 触发类型 - 坐标轴触发，显示所有系列数据
    },
    legend: {
      data: ['本月', '上月'], // 图例数据
      bottom: 0, // 图例位置 - 底部
      left: 'center', // 图例水平居中
      width: '80%', // 图例宽度占比
      pageButtonPosition: 'end', // 翻页按钮位置
      padding: [5, 10], // 内边距 [上下, 左右]
      itemGap: 20, // 图例项间距
    },
    grid: {
      left: '2%', // 左边距
      right: '2%', // 右边距
      bottom: '15%', // 底部边距，为图例留出空间
      containLabel: true, // 包含坐标轴标签
    },
    xAxis: {
      type: 'category', // 类目轴
      data: [
        '2024/7/1',
        '2024/7/2',
        '2024/7/3',
        '2024/7/4',
        '2024/7/5',
        '2024/7/6',
        '2024/7/7',
        '2024/7/8',
        '2024/7/9',
        '2024/7/10',
        '2024/7/11',
        '2024/7/12',
        '2024/7/13',
        '2024/7/14',
        '2024/7/15',
      ],
      axisLabel: {
        interval: 3, // 坐标轴刻度标签间隔显示
        margin: 15, // 刻度标签与轴线之间的距离
        hideOverlap: true, // 隐藏重叠的标签
        align: 'center', // 标签对齐方式
        padding: [0, 0, 0, 20], // 标签内边距 [上, 右, 下, 左]
        formatter: (value: string) => {
          return value; // 标签格式化函数
        },
      },
      axisTick: {
        alignWithLabel: true, // 刻度线与标签对齐
      },
    },
    yAxis: {
      type: 'value', // 数值轴
    },
    series: [
      {
        name: '本月', // 系列名称
        data: [150, 230, 224, 218, 135, 147, 260, 201, 176, 223, 189, 243, 256, 211, 242], // 系列数据
        type: 'line', // 系列类型 - 折线图
      },
      {
        name: '上月',
        data: [120, 200, 180, 240, 160, 130, 220, 181, 156, 203, 169, 233, 226, 191, 222],
        type: 'line',
      },
    ],
  };

  const chartRef = useChart(option);

  return (
    <Card title="基础折线图">
      <div ref={chartRef} style={CHART_STYLES.container} />
    </Card>
  );
};

export default LineChart;
