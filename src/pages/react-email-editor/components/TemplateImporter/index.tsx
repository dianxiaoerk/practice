import React, { useState } from 'react';
import { Upload, Button, Card, message, Modal, Typography, Space, Divider, Alert, Input, Tabs } from '@antd';
import { UploadOutlined, FileTextOutlined, EyeOutlined, ImportOutlined, CodeOutlined } from '@ant-design/icons';
import type { UploadProps } from '@antd';
import { TemplateImporterProps, SendGridTemplate, UploadFile } from '../../types';
import { validateSendGridTemplate, SAMPLE_SENDGRID_TEMPLATE } from '../../configs';
import classNames from 'classnames';
import styles from './index.module.less';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

/**
 * 模板导入组件
 * 支持SendGrid模板文件上传和示例模板导入
 */
const TemplateImporter: React.FC<TemplateImporterProps> = ({ onImport, loading = false, className }) => {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<SendGridTemplate | string | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('json');

  /**
   * 处理文件上传
   */
  const handleUpload: UploadProps['customRequest'] = (options) => {
    const { file, onSuccess, onError } = options;

    if (!(file instanceof File)) {
      onError?.(new Error('无效的文件'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const fileName = file.name.toLowerCase();

        if (fileName.endsWith('.json')) {
          // JSON 文件处理
          const template = JSON.parse(content);

          if (!validateSendGridTemplate(template)) {
            throw new Error('无效的SendGrid模板格式');
          }

          onSuccess?.(template);
          message.success('JSON模板文件解析成功');

          // 显示预览
          setPreviewTemplate(template);
          setPreviewVisible(true);
        } else if (fileName.endsWith('.html') || fileName.endsWith('.htm')) {
          // HTML 文件处理
          onSuccess?.(content);
          message.success('HTML文件解析成功');

          // 显示预览
          setPreviewTemplate(content);
          setPreviewVisible(true);
        } else {
          throw new Error('不支持的文件格式，请上传 JSON 或 HTML 文件');
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '文件解析失败';
        onError?.(new Error(errorMessage));
        message.error(errorMessage);
      }
    };

    reader.onerror = () => {
      const errorMessage = '文件读取失败';
      onError?.(new Error(errorMessage));
      message.error(errorMessage);
    };

    reader.readAsText(file);
  };

  /**
   * 文件上传状态变化
   */
  const handleChange: UploadProps['onChange'] = (info) => {
    const validFileList = (info?.fileList || []).filter(
      (file) => file.status === 'done' || file.status === 'uploading' || file.status === 'error',
    ) as UploadFile[];
    setFileList(validFileList);

    if (info.file.status === 'done') {
      message.success(`${info.file.name} 文件上传成功`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} 文件上传失败`);
    }
  };

  /**
   * 导入示例模板
   */
  const handleImportSample = () => {
    setPreviewTemplate(SAMPLE_SENDGRID_TEMPLATE);
    setPreviewVisible(true);
  };

  /**
   * 导入HTML内容
   */
  const handleImportHtml = () => {
    if (!htmlContent.trim()) {
      message.error('请输入HTML内容');
      return;
    }

    setPreviewTemplate(htmlContent);
    setPreviewVisible(true);
  };

  /**
   * 清空HTML内容
   */
  const handleClearHtml = () => {
    setHtmlContent('');
  };

  /**
   * 确认导入模板
   */
  const handleConfirmImport = () => {
    if (previewTemplate) {
      onImport(previewTemplate);
      setPreviewVisible(false);
      setPreviewTemplate(null);
      setFileList([]);
      message.success('模板导入成功');
    }
  };

  /**
   * 取消预览
   */
  const handleCancelPreview = () => {
    setPreviewVisible(false);
    setPreviewTemplate(null);
  };

  const uploadProps: UploadProps = {
    name: 'template',
    accept: '.json,.html,.htm',
    fileList,
    customRequest: handleUpload,
    onChange: handleChange,
    beforeUpload: (file) => {
      const fileName = file.name.toLowerCase();
      const isValidFile = fileName.endsWith('.json') || fileName.endsWith('.html') || fileName.endsWith('.htm');

      if (!isValidFile) {
        message.error('只能上传JSON或HTML格式的文件');
        return false;
      }

      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        message.error('文件大小不能超过10MB');
        return false;
      }

      return true;
    },
    onRemove: () => {
      setFileList([]);
    },
  };

  return (
    <div className={classNames(styles.templateImporter, className)}>
      <Card title="模板导入" size="small">
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* 使用说明 */}
          <Alert
            message="支持多种模板导入方式"
            description="您可以上传JSON/HTML格式的模板文件，直接粘贴HTML代码，或者使用示例模板开始编辑。"
            type="info"
            showIcon
          />

          {/* 导入方式选择 */}
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              {
                key: 'json',
                label: (
                  <span>
                    <FileTextOutlined />
                    JSON模板
                  </span>
                ),
                children: (
                  <div>
                    <Upload.Dragger {...uploadProps} style={{ padding: '20px' }}>
                      <p className="ant-upload-drag-icon">
                        <UploadOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
                      </p>
                      <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
                      <p className="ant-upload-hint">支持JSON格式的SendGrid模板文件，文件大小不超过10MB</p>
                    </Upload.Dragger>
                  </div>
                ),
              },
              {
                key: 'html',
                label: (
                  <span>
                    <CodeOutlined />
                    HTML代码
                  </span>
                ),
                children: (
                  <div>
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <div>
                        <Upload.Dragger {...uploadProps} style={{ padding: '20px' }}>
                          <p className="ant-upload-drag-icon">
                            <UploadOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
                          </p>
                          <p className="ant-upload-text">上传HTML文件</p>
                          <p className="ant-upload-hint">支持HTML格式的邮件模板文件</p>
                        </Upload.Dragger>
                      </div>

                      <Divider>或直接粘贴HTML代码</Divider>

                      <div>
                        <TextArea
                          value={htmlContent}
                          onChange={(e) => setHtmlContent(e.target.value)}
                          placeholder="请粘贴HTML代码..."
                          rows={8}
                          style={{ fontFamily: 'monospace' }}
                        />
                        <div style={{ marginTop: '12px', textAlign: 'right' }}>
                          <Space>
                            <Button onClick={handleClearHtml} disabled={!htmlContent.trim()}>
                              清空
                            </Button>
                            <Button type="primary" icon={<ImportOutlined />} onClick={handleImportHtml} disabled={!htmlContent.trim() || loading}>
                              导入HTML
                            </Button>
                          </Space>
                        </div>
                      </div>
                    </Space>
                  </div>
                ),
              },
              {
                key: 'sample',
                label: (
                  <span>
                    <EyeOutlined />
                    示例模板
                  </span>
                ),
                children: (
                  <div>
                    <Paragraph type="secondary">快速开始，使用我们提供的示例邮件模板</Paragraph>
                    <Button type="dashed" icon={<ImportOutlined />} onClick={handleImportSample} disabled={loading} size="large">
                      导入示例模板
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </Space>
      </Card>

      {/* 模板预览弹窗 */}
      <Modal
        title="模板预览"
        open={previewVisible}
        onOk={handleConfirmImport}
        onCancel={handleCancelPreview}
        okText="确认导入"
        cancelText="取消"
        width={800}
        confirmLoading={loading}
      >
        {previewTemplate && (
          <div className={styles.templatePreview}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {typeof previewTemplate === 'string' ? (
                // HTML 字符串预览
                <>
                  <div>
                    <Text strong>内容类型：</Text>
                    <Text>HTML 模板</Text>
                  </div>
                  <div>
                    <Text strong>HTML内容预览：</Text>
                    <div
                      className={styles.htmlPreview}
                      dangerouslySetInnerHTML={{
                        __html: previewTemplate.substring(0, 1000) + (previewTemplate.length > 1000 ? '...' : ''),
                      }}
                    />
                  </div>
                  <div>
                    <Text strong>源代码：</Text>
                    <Text code className={styles.plainTextPreview}>
                      {previewTemplate.substring(0, 300)}
                      {previewTemplate.length > 300 && '...'}
                    </Text>
                  </div>
                </>
              ) : (
                // SendGrid 模板预览
                <>
                  <div>
                    <Text strong>模板名称：</Text>
                    <Text>{previewTemplate.name}</Text>
                  </div>

                  {previewTemplate.subject && (
                    <div>
                      <Text strong>邮件主题：</Text>
                      <Text>{previewTemplate.subject}</Text>
                    </div>
                  )}

                  {previewTemplate.html_content && (
                    <div>
                      <Text strong>HTML内容预览：</Text>
                      <div
                        className={styles.htmlPreview}
                        dangerouslySetInnerHTML={{
                          __html: previewTemplate.html_content.substring(0, 500) + '...',
                        }}
                      />
                    </div>
                  )}

                  {previewTemplate.plain_content && (
                    <div>
                      <Text strong>纯文本内容：</Text>
                      <Text code className={styles.plainTextPreview}>
                        {previewTemplate.plain_content.substring(0, 200)}
                        {previewTemplate.plain_content.length > 200 && '...'}
                      </Text>
                    </div>
                  )}
                </>
              )}
            </Space>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TemplateImporter;
