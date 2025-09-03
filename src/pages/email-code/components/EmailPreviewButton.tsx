import { Button, Modal } from '@antd';
import { FC, useCallback, useState } from 'react';
import { EmailPreview } from './EmailCode/EmailPreview';
import { FormInstance } from '@antd';

interface EmailPreviewButtonProps {
  form: FormInstance;
}

export const EmailPreviewButton: FC<EmailPreviewButtonProps> = ({ form }) => {
  const [previewVisible, setPreviewVisible] = useState(false);

  const handlePreview = () => {
    setPreviewVisible(true);
  };

  const getPreviewData = useCallback(() => {
    const formValues = form.getFieldsValue();
    const emailData = formValues.email || {};
    const { content = '', links = [], subject, sender, attachments } = emailData;

    return {
      content,
      paramConfigs: { links },
      metadata: { subject, sender, attachments },
    };
  }, [form]);

  const { content, paramConfigs, metadata } = getPreviewData();

  return (
    <>
      <Button onClick={handlePreview}>预览</Button>

      <Modal
        title="邮件预览"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={null}
        width={800}
        style={{ top: 20 }}
        styles={{ body: { padding: 0, height: '70vh' } }}
      >
        {previewVisible && <EmailPreview content={content} paramConfigs={paramConfigs} metadata={metadata} />}
      </Modal>
    </>
  );
};
