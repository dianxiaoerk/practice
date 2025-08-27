import { FC, useEffect } from 'react';
import { Checkbox, Form, Input, message, Image } from '@antd';
import { Modal } from '@antd';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';
import { ExternalLink } from 'lucide-react';

export enum EMAIL_LINK_TYPE {
  TEXT = 'text',
  IMAGE = 'image',
}

export interface LinkFormValues {
  displayText?: string;
  href: string;
  enableTracking: boolean;
  url: string;
  type: EMAIL_LINK_TYPE;
  shortUrl?: string;
  imgSrc?: string;
}

interface LinkModalProps {
  visible: boolean;
  onCancel: () => void;
  initialValues?: LinkFormValues;
}

export const LinkModal: FC<LinkModalProps> = ({ visible, onCancel, initialValues }) => {
  const [form] = Form.useForm<LinkFormValues>();
  const { editor } = useEmailCodeContext();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        return;
      }
      // 新建模式时不需要在这里设置初始值，因为已经在 Hyperlinks 组件中通过 initialValues 传递了
      form.resetFields();
    }
  }, [visible, initialValues, form, editor]);

  const handleOk = async () => {
    try {
      await form.validateFields();
      const values = form?.getFieldsValue(true);

      if (!editor) {
        message.error('编辑器不可用');
        return;
      }

      const { displayText, enableTracking, shortUrl, url, imgSrc } = values;

      // 检查是否有选中内容或选中图片
      const { from, to } = editor.state.selection;
      const hasSelection = from !== to;
      const isImageLink = initialValues?.type === EMAIL_LINK_TYPE.IMAGE;

      if (!hasSelection && !isImageLink && !initialValues) {
        message.warning('请先选择要添加链接的文字或图片');
        return;
      }

      // 准备链接属性
      const linkAttributes = {
        href: enableTracking && shortUrl ? shortUrl : url,
        target: '_blank',
        shortUrl: enableTracking ? shortUrl : null,
        url,
        enableTracking,
      };

      if (initialValues?.url) {
        // 编辑现有链接
        editor.chain().focus().updateAttributes('link', linkAttributes).run();

        // 如果显示文本有变化，更新文本内容
        const currentText = editor.state.doc.textBetween(from, to, '');
        if (displayText && displayText !== currentText) {
          editor.chain().focus().insertContent(displayText).run();
        }
      } else {
        // 插入新链接
        if (isImageLink) {
          // 如果是图片链接，需要特殊处理
          // 使用传入的图片源URL
          const imageSrc = imgSrc || (initialValues as any)?.imgSrc || '';

          // 删除当前图片，然后插入带链接的图片
          editor
            .chain()
            .focus()
            .deleteSelection()
            .insertContent(
              `<a href="${linkAttributes.href}" target="${linkAttributes.target}" data-url="${linkAttributes.url}" data-enable-tracking="${linkAttributes.enableTracking}"${linkAttributes.shortUrl ? ` data-short-url="${linkAttributes.shortUrl}"` : ''}><img src="${imageSrc}" alt="${displayText || ''}" class="custom-image" /></a>`,
            )
            .run();
        } else if (displayText) {
          // 如果有显示文本，先插入文本再设置链接
          editor
            .chain()
            .focus()
            .insertContent(displayText)
            .setTextSelection({ from: from, to: from + displayText.length })
            .setLink(linkAttributes)
            .run();
        } else {
          // 直接对选中内容设置链接
          editor.chain().focus().setLink(linkAttributes).run();
        }
      }

      // TODO: 如果启用了点击监测，这里可以添加相关逻辑
      if (enableTracking) {
        console.warn('启用点击监测并转为短链功能待实现');
      }

      message.success('链接设置成功');
      onCancel();
    } catch (error) {
      console.error('设置链接失败:', error);
    }
  };

  return (
    <Modal
      title={initialValues?.url ? '编辑超链接' : '插入超链接'}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="保存"
      cancelText="取消"
      width={500}
      className={styles.modalWrapper}
    >
      <Form form={form} labelCol={{ span: 4 }} wrapperCol={{ span: 18 }} initialValues={initialValues}>
        <Form.Item label="显示为：">
          {initialValues?.type === EMAIL_LINK_TYPE.TEXT ? (
            <Form.Item
              name="displayText"
              rules={[
                {
                  required: true,
                  message: '请输入',
                },
              ]}
            >
              <Input placeholder="请输入显示文本" />
            </Form.Item>
          ) : (
            <Image src={initialValues?.imgSrc} width={100} preview={false} />
          )}
        </Form.Item>

        <Form.Item label={'链接地址'} required>
          <Form.Item noStyle dependencies={['enableTracking']}>
            {({ getFieldValue }) => {
              const enableTracking = getFieldValue('enableTracking');
              return (
                <>
                  <div className={styles.linkWrapper}>
                    {enableTracking ? (
                      // 短链
                      <>
                        <Form.Item name="shortUrl" key={'shortUrl'}>
                          <Input />
                        </Form.Item>
                      </>
                    ) : (
                      // 原始链接
                      <Form.Item
                        name="url"
                        key={'url'}
                        rules={[
                          { required: true, message: '请输入链接地址' },
                          {
                            pattern: /^https?:\/\//,
                            message: '请输入有效的链接地址（http或https）',
                          },
                        ]}
                      >
                        <Input placeholder="https://example.com" />
                      </Form.Item>
                    )}
                    <ExternalLink size={18} />
                  </div>
                  <Form.Item name="enableTracking" valuePropName="checked">
                    <Checkbox checked={enableTracking}>点击监测并转为短链</Checkbox>
                  </Form.Item>
                </>
              );
            }}
          </Form.Item>
        </Form.Item>
      </Form>
    </Modal>
  );
};
