import { FC, useEffect } from 'react';
import { Checkbox, Form, Input, message } from '@antd';
import { Modal } from '@antd';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';
import { ExternalLink } from 'lucide-react';

interface LinkFormValues {
  displayText: string;
  href: string;
  enableTracking: boolean;
  url: string;
  shortUrl?: string;
}

interface LinkModalProps {
  visible: boolean;
  onCancel: () => void;
  initialValues?: {
    href?: string;
    target?: string;
    displayText?: string;
    url?: string;
    shortUrl?: string;
    enableTracking?: boolean;
  };
}

export const LinkModal: FC<LinkModalProps> = ({ visible, onCancel, initialValues }) => {
  const [form] = Form.useForm<LinkFormValues>();
  const { editor } = useEmailCodeContext();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        return;
      }
      // 新建模式，获取选中的文字作为显示文本
      form.resetFields();
      if (editor) {
        const { from, to } = editor.state.selection;
        const selectedText = editor.state.doc.textBetween(from, to, '');
        form.setFieldsValue({
          displayText: selectedText || '',
          url: '',
          enableTracking: false,
        });
      }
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

      const { displayText, enableTracking, shortUrl, url } = values;

      // 检查是否有选中内容
      const { from, to } = editor.state.selection;
      const hasSelection = from !== to;

      if (!hasSelection && !initialValues) {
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

      if (initialValues) {
        // 编辑现有链接
        editor.chain().focus().updateAttributes('link', linkAttributes).run();

        // 如果显示文本有变化，更新文本内容
        const currentText = editor.state.doc.textBetween(from, to, '');
        if (displayText && displayText !== currentText) {
          editor.chain().focus().insertContent(displayText).run();
        }
      } else {
        // 插入新链接
        if (displayText) {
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
      title={initialValues ? '编辑超链接' : '插入超链接'}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="保存"
      cancelText="取消"
      width={500}
      className={styles.modalWrapper}
    >
      <Form form={form} labelCol={{ span: 4 }} wrapperCol={{ span: 18 }} initialValues={initialValues}>
        <Form.Item name="displayText" label="显示为：">
          <Input placeholder="请输入显示文本" />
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
