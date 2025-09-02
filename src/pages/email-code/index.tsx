import { Form, Input } from '@antd';
import styles from './index.less';
import EmailCode, { EmailCodeRef } from './components/EmailCode';
import { InsertContent } from './components/InsertContent';
import { useRef } from 'react';
import { LinkParams } from './components/EmailCode/MenuBar/type';

const EmailCodePage = () => {
  const [form] = Form.useForm();
  const emailCodeRef = useRef<EmailCodeRef>(null);

  const handleLinksParams = (key: string, data: LinkParams, operate: 'edit' | 'add' | 'delete', prevLinks: LinkParams[]) => {
    let finalLinks: LinkParams[] = [];
    switch (operate) {
      case 'edit':
        finalLinks = prevLinks?.map((item) => {
          if (item.key === key) return data;
          return item;
        });
        break;
      case 'delete':
        finalLinks = prevLinks?.filter((item) => item.key !== key);
        break;
      default:
        finalLinks = [...prevLinks, data];
        break;
    }
    form?.setFieldValue(['email', 'links'], finalLinks);
  };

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
                          handleLinksParams(key, data, operate, links);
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
