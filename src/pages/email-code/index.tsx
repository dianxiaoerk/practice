import { Form, Input } from '@antd';
import EmailCode from './components/EmailCode';
import { EmailCodeProvider } from './components/EmailCode/EmailCodeProvider';

const EmailCodePage = () => {
  const [form] = Form.useForm();
  return (
    <EmailCodeProvider>
      <Form form={form} labelCol={{ span: 2 }} wrapperCol={{ span: 18 }}>
        <Form.Item label={'主题'}>
          <Input />
        </Form.Item>
        <Form.Item label={'发件人'}>
          <Input />
        </Form.Item>
        <Form.Item label={'附件'}>
          <Input />
        </Form.Item>
        <Form.Item label={'正文：'}>
          <EmailCode />
        </Form.Item>
      </Form>
    </EmailCodeProvider>
  );
};

export default EmailCodePage;
