import { Form, Input, Button, Space } from '@antd';
import styles from './index.less';
import EmailCode, { EmailCodeRef } from './components/EmailCode';
import { InsertContent } from './components/InsertContent';
import { EmailPreviewButton } from './components/EmailPreviewButton';
import { useRef } from 'react';
import { LinkParams } from './components/EmailCode/MenuBar/type';
import { generateEmailHtml, setFormEmailData } from './components/EmailCode/EmailGenerator';
import { defaultContent } from '@/pages/email-code/components/EmailCode/configs';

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

  // 生成完整的邮件HTML
  const generateFullEmailHtml = () => {
    const formValues = form.getFieldsValue();
    const emailData = formValues.email || {};
    const { links = [] } = emailData;

    if (!emailCodeRef.current?.editor) {
      console.error('编辑器未准备好');
      return '';
    }

    // 获取当前编辑器内容
    const currentContent = emailCodeRef.current.editor.getHTML();

    // 生成完整的邮件HTML
    const fullHtml = generateEmailHtml({
      content: currentContent,
      paramConfigs: { links },
      metadata: {
        subject: formValues.subject,
        sender: formValues.sender,
        attachments: formValues.attachments,
      },
      includeResponsive: true,
    });

    // eslint-disable-next-line no-console
    console.log('生成的完整邮件HTML:', fullHtml);

    // 这里可以调用API发送到后端
    // await api.sendEmail({ html: fullHtml, ...metadata });

    return fullHtml;
  };

  // 模拟从后端加载邮件数据进行回显
  const loadEmailFromBackend = () => {
    // 模拟后端返回的完整邮件HTML
    const mockEmailHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>测试邮件主题</title>
</head>
<body>
  <div class="email-container">
    <p>这是一封测试邮件</p>
    <a href="http://example.com" data-key="_.link.1">点击这里</a>
  </div>
</body>
</html>`;

    // 使用解析函数回显到表单
    const result = setFormEmailData(form, mockEmailHtml);

    // 设置编辑器内容
    if (emailCodeRef.current?.editor && result.content) {
      emailCodeRef.current.editor.commands.setContent(result.content);
    }
    // eslint-disable-next-line no-console
    console.log('回显的数据:', result);
  };

  return (
    <Form
      form={form}
      labelCol={{ span: 2 }}
      wrapperCol={{ span: 22 }}
      initialValues={{
        email: {
          content: defaultContent,
        },
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <span>内容设置</span>
        <Space>
          <Button onClick={generateFullEmailHtml} type="primary">
            生成邮件HTML
          </Button>
          <Button onClick={loadEmailFromBackend}>测试回显</Button>
          <EmailPreviewButton form={form} />
        </Space>
      </div>
      <div className={styles.emailContentWrapper}>
        <div className={styles.contentEditor}>
          <Form.Item label={'主题'} name={['email', 'subject']}>
            <Input />
          </Form.Item>
          <Form.Item label={'发件人'} name={['email', 'sender']}>
            <Input />
          </Form.Item>
          <Form.Item label={'附件'} name={['email', 'attachments']}>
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
