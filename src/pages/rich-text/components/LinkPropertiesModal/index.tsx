import { ModalForm } from '@/components/ModalForm';
import { RichTextInputInstance } from '@/components/RichTextInput';
import { Form, Input, Tag } from '@antd';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { FC, RefObject, useState } from 'react';
import { generateNextLinkKey } from '../../config';

export const LinkPropertiesModal: FC<{ richTextRef: RefObject<RichTextInputInstance> }> = ({ richTextRef }) => {
  const [visible, setVisible] = useState(false);
  const form = useFormInstance();

  return (
    <>
      <Tag onClick={() => setVisible(true)}>自定义链接</Tag>
      <ModalForm
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={async (data) => {
          const { paramsDescription } = form.getFieldValue('content') || {};
          const linkName = generateNextLinkKey(paramsDescription);
          richTextRef?.current?.insertParams({
            name: data.link,
            value: `{{${linkName}}}`,
            extraData: {
              [linkName]: {
                frontName: data.link,
              },
            },
          });
        }}
      >
        <Form.Item name="link" rules={[{ required: true }]} label="链接">
          <Input placeholder="请输入链接" />
        </Form.Item>
      </ModalForm>
    </>
  );
};
