import React, { FC, useState, useEffect } from 'react';
import { Popover, Radio, ColorPicker, Input, Button, Space, Upload, App, Divider } from '@antd';
import { Color } from 'antd/es/color-picker';
import { UploadOutlined } from '@ant-design/icons';
import { UploadProps } from '@antd';
import styles from './BackgroundPopover.less';

interface BackgroundPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (config: BackgroundConfig) => void;
  initialConfig?: BackgroundConfig;
  children: React.ReactElement;
}

export interface BackgroundConfig {
  type: 'color' | 'image';
  backgroundColor: string;
  backgroundImage: string;
}

export const BackgroundPopover: FC<BackgroundPopoverProps> = ({ open, onOpenChange, onConfirm, initialConfig, children }) => {
  const [backgroundType, setBackgroundType] = useState<'color' | 'image'>(initialConfig?.type || 'color');
  const [backgroundColor, setBackgroundColor] = useState(initialConfig?.backgroundColor || '#1890ff');
  const [imageUrl, setImageUrl] = useState(initialConfig?.backgroundImage || '');
  const { message } = App.useApp();

  // 同步初始配置
  useEffect(() => {
    if (initialConfig) {
      setBackgroundType(initialConfig.type);
      setBackgroundColor(initialConfig.backgroundColor);
      setImageUrl(initialConfig.backgroundImage);
    }
  }, [initialConfig]);

  // 实时应用配置
  const applyConfig = (type: 'color' | 'image', bgColor: string, bgImage: string) => {
    const config: BackgroundConfig = {
      type,
      backgroundColor: bgColor,
      backgroundImage: type === 'image' ? bgImage : '',
    };
    onConfirm(config);
  };

  const handleTypeChange = (e: any) => {
    const newType = e.target.value;
    setBackgroundType(newType);
    applyConfig(newType, backgroundColor, imageUrl);
  };

  const handleColorChange = (color: Color) => {
    const newColor = color.toHexString();
    setBackgroundColor(newColor);
    applyConfig('color', newColor, imageUrl);
  };

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setImageUrl(newUrl);
    applyConfig('image', backgroundColor, newUrl);
  };

  const handleUpload: UploadProps['customRequest'] = ({ file, onSuccess, onError }) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImageUrl(result);
      applyConfig('image', backgroundColor, result);
      onSuccess?.(result);
      message.success('图片上传成功');
    };
    reader.onerror = () => {
      onError?.(new Error('图片读取失败'));
      message.error('图片读取失败');
    };
    reader.readAsDataURL(file as File);
  };

  const content = (
    <div className={styles.popoverContent}>
      <div className={styles.section}>
        <Radio.Group value={backgroundType} onChange={handleTypeChange} size="small">
          <Radio value="color">颜色</Radio>
          <Radio value="image">图片</Radio>
        </Radio.Group>
      </div>

      <Divider style={{ margin: '12px 0' }} />

      {backgroundType === 'color' && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>选择颜色</div>
          <ColorPicker value={backgroundColor} onChange={handleColorChange} showText size="small" style={{ width: '100%' }} />
        </div>
      )}

      {backgroundType === 'image' && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>图片设置</div>
          <Space direction="vertical" size={8} style={{ width: '100%' }}>
            <Upload accept="image/*" showUploadList={false} customRequest={handleUpload}>
              <Button icon={<UploadOutlined />} size="small" style={{ width: '100%' }}>
                上传图片
              </Button>
            </Upload>

            <div className={styles.urlInput}>
              <div className={styles.inputLabel}>或输入图片链接：</div>
              <Input size="small" placeholder="https://example.com/image.jpg" value={imageUrl} onChange={handleImageUrlChange} />
            </div>
          </Space>
        </div>
      )}

      <Divider style={{ margin: '12px 0' }} />

      <div className={styles.section}>
        <div className={styles.sectionTitle}>预览效果</div>
        <div
          className={styles.preview}
          style={{
            backgroundColor: backgroundType === 'color' ? backgroundColor : 'transparent',
            backgroundImage: backgroundType === 'image' && imageUrl ? `url(${imageUrl})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {backgroundType === 'image' && !imageUrl ? '选择图片' : '按钮预览'}
        </div>
      </div>
    </div>
  );

  return (
    <Popover content={content} trigger="click" open={open} onOpenChange={onOpenChange} placement="bottomLeft" className={styles.backgroundPopover}>
      {children}
    </Popover>
  );
};
