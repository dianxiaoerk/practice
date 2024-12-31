import { ModalForm } from '@/components/ModalForm';
import { Form, Input, Tag } from '@antd';
import { FC, useState } from 'react';

export const LinkPropertiesModal: FC = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Tag onClick={() => setVisible(true)}>自定义链接</Tag>
      <ModalForm
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={async (data) => {
          // eslint-disable-next-line no-console
          console.log(data, 'data');
          return new Promise((resolve) => {
            setTimeout(() => {
              resolve();
            }, 5000);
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
