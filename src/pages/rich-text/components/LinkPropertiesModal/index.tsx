import { ModalForm } from '@/components/ModalForm';

import { Form, Input, Tag } from '@antd';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { FC, useEffect, useState } from 'react';
import { generateNextLinkKey } from '../../config';
import { useRichText } from '@/components/RichTextInput/context';

export const LinkPropertiesModal: FC = () => {
  const [visible, setVisible] = useState(false);
  const form = useFormInstance();
  const [modalForm] = Form.useForm();
  const { actionData, setActionData, activeEditor } = useRichText();

  useEffect(() => {
    if (!actionData) return;
    setVisible(true);
    modalForm.setFieldsValue({ link: actionData.name });
  }, [actionData, form]);

  const handleOk = async (data) => {
    if (actionData) {
      actionData?.updateAttributes?.({
        name: data.link,
      });
      setActionData(null);
      return;
    }
    const { paramsDescription } = form.getFieldValue('content') || {};
    const linkName = generateNextLinkKey(paramsDescription);
    if (activeEditor) {
      activeEditor.insertParams({
        name: data.link,
        value: `{{${linkName}}}`,
        extraData: {
          [linkName]: {
            frontName: data.link,
          },
        },
      });
    }
    setActionData(null);
  };

  return (
    <>
      <Tag onClick={() => setVisible(true)}>自定义链接</Tag>
      <ModalForm
        open={visible}
        onCancel={() => {
          setVisible(false);
          setActionData(null);
        }}
        formProps={{
          form: modalForm,
        }}
        onOk={handleOk}
      >
        <Form.Item name="link" rules={[{ required: true }]} label="链接">
          <Input placeholder="请输入链接" />
        </Form.Item>
      </ModalForm>
    </>
  );
};
