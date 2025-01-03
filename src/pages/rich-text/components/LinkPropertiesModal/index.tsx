import { ModalForm } from '@/components/ModalForm';
import { RichTextInputInstance } from '@/components/RichTextInput';
import { Form, Input, Tag } from '@antd';
import { FC, RefObject, useState } from 'react';

export const LinkPropertiesModal: FC<{ richTextRef: RefObject<RichTextInputInstance> }> = ({ richTextRef }) => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Tag onClick={() => setVisible(true)}>自定义链接</Tag>
      <ModalForm
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={async (data) => {
          richTextRef?.current?.insertParams({ name: data.link, value: `{{_link_.1}}` });
          return new Promise((resolve) => {
            setTimeout(() => {
              resolve();
            }, 1);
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
