import { Form, Input } from '@antd';
import EmailCode from './components/EmailCode';
import { EmailCodeProvider } from './components/EmailCode/EmailCodeProvider';
import styles from './index.less';
import { InsertContent } from './components/InsertContent';

const EmailCodePage = () => {
  const [form] = Form.useForm();
  return (
    <Form form={form} labelCol={{ span: 2 }} wrapperCol={{ span: 22 }}>
      <EmailCodeProvider>
        <div className={styles.emailContentWrapper}>
          <div className={styles.contentEditor}>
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
          </div>

          <InsertContent />
        </div>
      </EmailCodeProvider>
    </Form>
  );
};

export default EmailCodePage;
