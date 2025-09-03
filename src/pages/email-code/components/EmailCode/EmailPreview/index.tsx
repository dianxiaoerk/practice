import { FC, useMemo, useRef, useEffect } from 'react';

import styles from './index.less';
import { generateEmailHtml } from '../EmailGenerator';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';

interface EmailPreviewProps {
  content: string;
  paramConfigs?: any;
  metadata?: {
    subject?: string;
    sender?: string;
    attachments?: string;
  };
}

export const EmailPreview: FC<EmailPreviewProps> = ({ content, paramConfigs = { links: [] }, metadata = {} }) => {
  // const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 设备配置
  // const deviceConfigs = {
  //   desktop: { ...getDeviceConfig('desktop'), icon: Monitor },
  //   tablet: { ...getDeviceConfig('tablet'), icon: Tablet },
  //   mobile: { ...getDeviceConfig('mobile'), icon: Smartphone },
  // };
  //
  // const currentConfig = deviceConfigs[selectedDevice];

  // 生成完整的邮件HTML（包含完整样式）
  const fullEmailHtml = useMemo(() => {
    return generateEmailHtml({
      content,
      paramConfigs,
      metadata,
      includeResponsive: true,
    });
  }, [content, paramConfigs, metadata]);

  // 当使用iframe时，更新iframe内容
  useEffect(() => {
    if (iframeRef.current) {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        // 直接使用标准响应式HTML，让iframe宽度触发媒体查询
        doc.write(fullEmailHtml);
        doc.close();
      }
    }
  }, [fullEmailHtml]);

  return (
    <div className={styles.previewWrapper}>
      {/* 设备选择器 */}
      {/*<div className={styles.deviceSelector}>*/}
      {/*  <Space>*/}
      {/*    <span>预览设备：</span>*/}
      {/*    <Select*/}
      {/*      value={selectedDevice}*/}
      {/*      onChange={setSelectedDevice}*/}
      {/*      style={{ width: 120 }}*/}
      {/*      options={Object.entries(deviceConfigs).map(([key, config]) => ({*/}
      {/*        value: key,*/}
      {/*        label: (*/}
      {/*          <Space>*/}
      {/*            <config.icon size={14} />*/}
      {/*            {config.name}*/}
      {/*          </Space>*/}
      {/*        ),*/}
      {/*      }))}*/}
      {/*    />*/}
      {/*    <span className={styles.deviceInfo}>*/}
      {/*      宽度: {currentConfig.width}px | 基准字体: {currentConfig.baseFontSize}px*/}
      {/*    </span>*/}
      {/*  </Space>*/}
      {/*</div>*/}

      {/* 预览容器 */}
      <div className={styles.previewContainer}>
        <div
          className={styles.deviceFrame}
          style={{
            width: 600,
            // currentConfig.width
          }}
        >
          {/* 邮件客户端头部信息 */}
          {(metadata.subject || metadata.sender || metadata.attachments) && (
            <div
              style={{
                backgroundColor: '#f8f9fa',
                borderBottom: '1px solid #e8e8e8',
                padding: '12px 16px',
                fontSize: '12px',
                color: '#666',
                lineHeight: '1.4',
              }}
            >
              {metadata.subject && (
                <div>
                  <strong>主题：</strong> {metadata.subject}
                </div>
              )}
              {metadata.sender && (
                <div>
                  <strong>发件人：</strong> {metadata.sender}
                </div>
              )}
              {metadata.attachments && (
                <div>
                  <strong>附件：</strong> {metadata.attachments}
                </div>
              )}
            </div>
          )}

          <iframe
            ref={iframeRef}
            className={styles.emailContainer}
            style={{
              width: '100%',
              minHeight: '400px',
              border: 'none',
              backgroundColor: '#fff',
            }}
            title="邮件预览"
          />
        </div>
      </div>
    </div>
  );
};
