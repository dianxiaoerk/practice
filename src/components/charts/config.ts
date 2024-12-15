// 基础配置 - 所有图表共享的默认配置
export const BASE_CHART_CONFIG = {
  // 标题配置
  title: {
    left: 'center', // 标题水平居中
    bottom: 0, // 将标题移到底部
    borderWidth: 0, // 移除标题边框
    textStyle: {
      fontSize: 14,
      fontWeight: 'normal',
    },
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
    pageIconColor: '#999', // 翻页按钮颜色
    pageIconInactiveColor: '#ccc', // 禁用状态的翻页按钮颜色
    pageIconSize: 15, // 翻页按钮大小
    pageTextStyle: {
      // 页码文字样式
      color: '#666',
    },
    borderWidth: 0, // 移除边框
    splitLine: {
      // 移除分割线
      show: false,
    },
    top: undefined, // 清除顶部位置
    borderColor: 'transparent', // 边框颜色透明
    borderType: 'solid', // 边框类型
    backgroundColor: 'transparent', // 背景色透明
    inactiveColor: '#ccc', // 图例关闭时的颜色
    textStyle: {
      // 图例文字样式
      color: '#666',
      fontSize: 12,
    },
    itemStyle: {
      // 图例标记的样式
      borderWidth: 0,
    },
    emphasis: {
      // 图例高亮时的样式
      borderWidth: 0,
      borderColor: 'transparent',
    },
  },
  // 网格配置
  grid: {
    top: 20, // 减少顶部间距
    bottom: 60, // 距离容器下侧距离
    left: '10%', // 距离容器左侧距离
    right: '10%', // 距离容器右侧距离
    containLabel: true, // 包含坐标轴标签
  },
  // 移除默认的坐标轴配置
} as const;

// 图表容器样式配置
export const CHART_STYLES = {
  // 容器样式
  container: {
    height: '400px',
    width: '100%',
    minHeight: '300px',
    minWidth: '300px',
    transition: 'all 0.3s',
  },
  // Card 样式
  card: {
    '.ant-card-head': {
      borderBottom: 'none', // 移除 Card 标题下方的分割线
    },
    '.ant-card-body': {
      paddingTop: 0, // 减少顶部内边距
    },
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
