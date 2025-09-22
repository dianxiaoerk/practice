import React, { useState } from 'react';
import { Row, Col, Card, Button, Space, message, Typography } from '@antd';
import { DownloadOutlined, SaveOutlined, ReloadOutlined, FileTextOutlined } from '@ant-design/icons';
import EmailEditorComponent from './components/EmailEditor';
import TemplateImporter from './components/TemplateImporter';
import { useEmailEditor } from './hooks/useEmailEditor';
import { DEFAULT_EDITOR_CONFIG } from './configs';
import type { SendGridTemplate, EmailEditorDesign } from './types';

const { Title } = Typography;

/**
 * React邮件编辑器主页面
 * 集成邮件编辑器和模板导入功能
 */
const ReactEmailEditorPage: React.FC = () => {
  const [showImporter, setShowImporter] = useState(false);

  // 使用自定义Hook管理编辑器状态
  const { editorRef, design, importTemplate, exportTemplate, exportHtml, resetEditor, loading, error, clearError } = useEmailEditor();

  /**
   * 处理模板导入
   */
  const handleImportTemplate = async (template: SendGridTemplate | EmailEditorDesign | string) => {
    try {
      await importTemplate(template);
      setShowImporter(false);

      if (typeof template === 'string') {
        message.success('HTML模板导入成功！');
      } else {
        message.success('模板导入成功！');
      }
    } catch (error) {
      console.error('模板导入失败:', error);
      message.error('模板导入失败，请检查模板格式');
    }
  };

  /**
   * 导出HTML
   */
  const handleExportHtml = async () => {
    try {
      const htmlContent = await exportHtml();
      if (htmlContent) {
        // 创建下载链接
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'email-template.html';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        message.success('HTML导出成功！');
      }
    } catch (error) {
      console.error('HTML导出失败:', error);
      message.error('HTML导出失败');
    }
  };

  /**
   * 保存设计
   */
  const handleSaveDesign = async () => {
    try {
      const designData = await exportTemplate();
      if (designData) {
        // 创建下载链接
        const blob = new Blob([JSON.stringify(designData, null, 2)], {
          type: 'application/json',
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'email-design.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        message.success('设计文件保存成功！');
      }
    } catch (error) {
      console.error('设计文件保存失败:', error);
      message.error('设计文件保存失败');
    }
  };

  /**
   * 重置编辑器
   */
  const handleReset = () => {
    resetEditor();
    message.success('编辑器已重置');
  };

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <Row gutter={[24, 24]}>
        {/* 头部标题和操作栏 */}
        <Col span={24}>
          <Card>
            <Row justify="space-between" align="middle">
              <Col>
                <Title level={2} style={{ margin: 0 }}>
                  <FileTextOutlined /> 邮件编辑器
                </Title>
              </Col>
              <Col>
                <Space>
                  <Button type="primary" icon={<FileTextOutlined />} onClick={() => setShowImporter(!showImporter)}>
                    {showImporter ? '隐藏导入' : '导入模板'}
                  </Button>
                  <Button icon={<SaveOutlined />} onClick={handleSaveDesign} loading={loading}>
                    保存设计
                  </Button>
                  <Button icon={<DownloadOutlined />} onClick={handleExportHtml} loading={loading}>
                    导出HTML
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={handleReset} disabled={loading}>
                    重置
                  </Button>
                </Space>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* 模板导入区域 */}
        {showImporter && (
          <Col span={24}>
            <TemplateImporter onImport={handleImportTemplate} loading={loading} />
          </Col>
        )}

        {/* 主编辑器区域 */}
        <Col span={24}>
          <Card title="邮件编辑器" style={{ minHeight: '750px' }} styles={{ body: { padding: 0 } }}>
            <EmailEditorComponent
              ref={editorRef}
              config={DEFAULT_EDITOR_CONFIG}
              minHeight={700}
              onReady={() => {
                // 编辑器准备就绪
                clearError();
              }}
              onLoad={() => {
                // 编辑器加载完成
              }}
            />
          </Card>
        </Col>

        {/* 状态信息 */}
        {(error || design) && (
          <Col span={24}>
            <Card title="状态信息" size="small">
              {error && <div style={{ color: '#ff4d4f', marginBottom: '8px' }}>错误: {error}</div>}
              {design && <div style={{ color: '#52c41a' }}>当前设计包含 {design.body.rows.length} 行内容</div>}
            </Card>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default ReactEmailEditorPage;
