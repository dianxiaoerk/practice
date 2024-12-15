import { Row, Col } from '@antd';
import LineChart from '@/components/charts/LineChart';
import BarChart from '@/components/charts/BarChart';
import PieChart from '@/components/charts/PieChart';
import ScatterChart from '@/components/charts/ScatterChart';
import GaugeChart from '@/components/charts/GaugeChart';
import HeatmapChart from '@/components/charts/HeatmapChart';
import FunnelChart from '@/components/charts/FunnelChart';
import TreeChart from '@/components/charts/TreeChart';
import GraphChart from '@/components/charts/GraphChart';
import LiquidChart from '@/components/charts/LiquidChart';
// import RadarChart from '@/components/charts/RadarChart';

/**
 * 图表展示页面
 * 包含多种 ECharts 图表示例：
 * 1. 折线图：展示数据趋势变化
 * 2. 柱状图：对比数据大小
 * 3. 饼图：展示数据占比
 * 4. 散点图：展示数据分布
 * 5. 雷达图：多维度数据对比
 * 6. 仪表盘：展示指标完成情况
 * 7. 热力图：展示数据密度分布
 * 8. 漏斗图：展示转化率
 * 9. 树图：展示层级关系
 * 10. 关系图：展示节点关系
 * 11. 水球图：展示进度
 */
const ChartsPage = () => {
  return (
    <Row gutter={[16, 16]}>
      {/* 基础图表 */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <LineChart /> {/* 销售趋势分析 - 折线图 */}
      </Col>
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <BarChart /> {/* 销量对比分析 - 柱状图 */}
      </Col>

      {/* 占比类图表 */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <PieChart /> {/* 收入来源分布 - 饼图 */}
      </Col>
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <FunnelChart /> {/* 转化漏斗分析 - 漏斗图 */}
      </Col>

      {/* 分布类图表 */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <ScatterChart /> {/* 数据分布分析 - 散点图 */}
      </Col>
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <HeatmapChart /> {/* 访问热力分布 - 热力图 */}
      </Col>

      {/* 多维度分析图表 */}
      {/* 部门预算分析 - 雷达图 */}
      {/* <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <RadarChart />
      </Col> */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <GraphChart /> {/* 依赖关系分析 - 关系图 */}
      </Col>

      {/* 指标类图表 */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <GaugeChart /> {/* 业务完成情况 - 仪表盘 */}
      </Col>
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <LiquidChart /> {/* 项目进度展示 - 水球图 */}
      </Col>

      {/* 结构类图表 */}
      <Col xs={24} sm={24} md={12} lg={12} xl={12}>
        <TreeChart /> {/* 技术栈结构 - 树图 */}
      </Col>
    </Row>
  );
};

export default ChartsPage;
