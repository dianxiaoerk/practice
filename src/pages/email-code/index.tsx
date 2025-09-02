import { Form, Input } from '@antd';
import styles from './index.less';
import EmailCode, { EmailCodeRef } from '@/pages/email-code/components/EmailCode';
import { InsertContent } from './components/InsertContent';
import { useRef } from 'react';

const EmailCodePage = () => {
  const [form] = Form.useForm();
  const emailCodeRef = useRef<EmailCodeRef>(null);

  return (
    <Form form={form} labelCol={{ span: 2 }} wrapperCol={{ span: 22 }}>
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

          <Form.Item
            dependencies={[
              ['email', 'content'],
              ['email', 'paramsDescription'],
              ['email', 'links'],
            ]}
            noStyle
          >
            {({ getFieldValue }) => {
              const { paramsDescription = {}, links = [] } = getFieldValue('email') || {};
              return (
                <Form.Item label={'正文：'} name={['email', 'content']}>
                  <EmailCode
                    ref={emailCodeRef}
                    paramConfigs={{
                      paramsDescription,
                      links,
                      onParamsChange: (key, data, operate) => {
                        if (key?.includes('_.link')) {
                          switch (operate) {
                            case 'edit':
                              form?.setFieldValue(
                                ['email', 'links'],
                                links?.map((item: Record<string, any>) => {
                                  if (item?.key === key) return data;
                                  return item;
                                }),
                              );
                              break;
                            case 'remove':
                              break;
                            default:
                              form?.setFieldValue(['email', 'links'], [...links, data]);
                          }
                          return;
                        }
                        form?.setFieldValue(['email', 'paramsDescription'], {
                          ...paramsDescription,
                          [key]: data,
                        });
                      },
                    }}
                  />
                </Form.Item>
              );
            }}
          </Form.Item>
        </div>
        <Form.Item noStyle shouldUpdate>
          {() => {
            return <InsertContent emailCodeRef={emailCodeRef} />;
          }}
        </Form.Item>
      </div>
    </Form>
  );
};

export default EmailCodePage;
