import React, { useMemo } from 'react';
import { BlockManager, BasicType } from 'easy-email-core';
import { EmailEditor, EmailEditorProvider, IEmailTemplate } from 'easy-email-editor';
import { Button, Space, message } from '@antd';
import { DownloadOutlined } from '@ant-design/icons';

import 'easy-email-editor/lib/style.css';

export default function Editor() {
  // 创建默认模板数据
  const initialValues: IEmailTemplate = useMemo(() => {
    return {
      subject: 'Welcome to Easy-email',
      subTitle: 'Nice to meet you!',
      content: BlockManager.getBlockByType(BasicType.PAGE)!.create({}),
    };
  }, []);

  // 图片上传处理函数
  const handleUploadImage = async (file: Blob): Promise<string> => {
    return Promise.resolve(URL.createObjectURL(file));
  };

  // 导出模板
  const exportTemplate = (values: IEmailTemplate) => {
    try {
      const jsonString = JSON.stringify(values, null, 2);

      // 创建下载链接
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'email-template.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      message.success('模板已导出下载');
    } catch (error) {
      console.error('导出失败:', error);
      message.error('导出失败');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <EmailEditorProvider height={'100%'} data={initialValues} onUploadImage={handleUploadImage} dashed={false} autoComplete>
        {({ values }) => {
          return (
            <>
              {/* 自定义工具栏 */}
              <div
                style={{
                  padding: '12px 16px',
                  background: '#fff',
                  borderBottom: '1px solid #e0e0e0',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>📧 Easy Email 编辑器</h2>
                    <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#666' }}>在编辑区域直接点击内容进行编辑，支持图片上传和富文本编辑</p>
                  </div>

                  <Space>
                    <Button type="primary" icon={<DownloadOutlined />} onClick={() => exportTemplate(values)} size="small">
                      导出模板
                    </Button>
                  </Space>
                </div>
              </div>

              {/* 编辑器主体 */}
              <div style={{ flex: 1, background: '#f5f5f5', padding: '20px' }}>
                <div
                  style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    background: '#fff',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    overflow: 'hidden',
                    minHeight: '600px',
                  }}
                >
                  <EmailEditor />
                </div>
              </div>
            </>
          );
        }}
      </EmailEditorProvider>
    </div>
  );
}
