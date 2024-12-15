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
    tooltip: {
      trigger: 'axis', // 坐标轴触发，同时显示多个系列的数据
    },
    legend: {
      data: ['本月', '上月'], // 图例数据项
      bottom: 0, // 图例位置 - 底部
      left: 'center', // 图例水平居中
      width: '80%', // 图例宽度
      pageButtonPosition: 'end', // 翻页按钮位置
      padding: [5, 10], // 图例内边距 [上下, 左右]
      itemGap: 20, // 图例项间距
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
        interval: 3, // 标签间隔显示，每隔4个显示一个
        margin: 15, // 标签与轴线距离
        hideOverlap: true, // 隐藏重叠标签
        padding: [0, 0, 0, 20], // 标签内边距 [上, 右, 下, 左]
        formatter: (value: string) => {
          return value; // 标签格式化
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
        data: [120, 200, 150, 80, 70, 110, 130, 165, 145, 170, 90, 110, 140, 130, 160], // 系列数据
        type: 'bar', // 系列类型 - 柱状图
      },
      {
        name: '上月',
        data: [100, 180, 140, 90, 80, 100, 120, 145, 135, 150, 85, 100, 130, 120, 140],
        type: 'bar',
      },
    ],
    grid: {
      left: '2%', // 图表区域左边距
      right: '2%', // 图表区域右边距
      bottom: '15%', // 图表区域底部边距
      containLabel: true, // 包含坐标轴标签
    },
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
