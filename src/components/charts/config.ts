// 基础配置 - 所有图表共享的默认配置
export const BASE_CHART_CONFIG = {
  // 标题配置
  title: {
    left: 'center', // 标题水平居中
  },
  // 提示框配置
  tooltip: {
    trigger: 'item', // 触发类型 - 数据项触发
  },
  // 图例配置
  legend: {
    type: 'scroll', // 可滚动的图例
    bottom: 0, // 位于底部
    left: 'center', // 水平居中
    width: '80%', // 宽度占比
    padding: [5, 10], // 内边距 [上下, 左右]
    itemGap: 20, // 图例项之间的间距
    pageButtonPosition: 'end', // 翻页按钮位置
  },
  // 网格配置
  grid: {
    top: 60, // 距离容器上侧距离
    bottom: 60, // 距离容器下侧距离
    left: '10%', // 距离容器左侧距离
    right: '10%', // 距离容器右侧距离
    containLabel: true, // 包含坐标轴标签
  },
  // X轴配置 - 适用于折线图、柱状图等
  xAxis: {
    type: 'category', // 类目轴
  },
  // Y轴配置
  yAxis: {
    type: 'value', // 数值轴
  },
} as const;

// 图表容器样式配置
export const CHART_STYLES = {
  // 容器样式
  container: {
    height: '400px', // 固定高度
    width: '100%', // 宽度占满
    minHeight: '300px', // 最小高度
    minWidth: '300px', // 最小宽度
    transition: 'all 0.3s', // 过渡动画
  },
  // 系列通用样式
  series: {
    center: ['50%', '45%'], // 中心点位置 [水平位置, 垂直位置]
    top: 30, // 上边距
    bottom: 40, // 下边距
  },
} as const;

// 响应式配置 - 根据容器宽度动态调整
export const getResponsiveConfig = (width: number) => ({
  legend: {
    itemWidth: width < 500 ? 15 : 25, // 图例标记的宽度
    itemHeight: width < 500 ? 15 : 25, // 图例标记的高度
    textStyle: {
      fontSize: width < 500 ? 12 : 14, // 图例文字大小
    },
    pageIconSize: width < 500 ? 12 : 15, // 翻页按钮大小
  },
});
