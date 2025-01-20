import { RichTextProvider, transformTemplateText, useRichText } from '@/components/RichTextInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';
import { Button, Form, Input } from '@antd';

import { FormTemplateRichTextInput } from '@/components/RichTextInput/FormRichTextInput';

const RichTextForm = () => {
  const [form] = Form.useForm();
  const { setActionData } = useRichText();

  return (
    <Form
      form={form}
      labelCol={{ span: 5 }} // label 宽度占比
      wrapperCol={{ span: 18 }} // 内容区域宽度占比
      labelAlign="right" // label 文本对齐方式
      onFinish={async () => {
        await form.validateFields();
        // eslint-disable-next-line no-console
        console.log(form.getFieldsValue(), 'form.getFieldsValue()');
      }}
    >
      <Form.Item noStyle shouldUpdate>
        {(form) => {
          const content = form.getFieldValue('content') || {};
          const html = form.getFieldValue('html') || '';
          // eslint-disable-next-line no-console
          console.log(content, 'content');
          const { templateParams = { content: '' }, paramsDescription: currentParamsDescription = {} } = content;
          const preview1 = transformTemplateText(templateParams?.content, currentParamsDescription);
          const preview2 = transformTemplateText(templateParams?.content2, currentParamsDescription);
          const preview3 = transformTemplateText(templateParams?.content3, currentParamsDescription);
          return (
            <>
              <Button onClick={() => form.resetFields(['content'])}>清空</Button>
              <div className={styles.richTextWrapper}>
                <div>
                  <h4>纯文本预览：{preview1}</h4>
                  <h4>HTML预览：{html}</h4>
                  <h4>保存的值：{templateParams?.content}</h4>
                  <h4>paramsDescription：{JSON.stringify(currentParamsDescription)}</h4>
                </div>
                <div>
                  {/* <FormRichTextInput
                    name={['content', 'templateParams', 'content']}
                    label="富文本"
                    required
                    richTextProps={{
                      extraDataName: ['content', 'paramsDescription'],
                      readonly: true,
                      onRichTextChange: (data) => {
                        form.setFieldsValue({
                          html: data.html,
                        });
                      },
                      onParamClick: (data) => {
                        setActionData({
                          type: 'link',
                          ...data,
                        });
                      },
                    }}
                  /> */}
                  {/* <FormRichTextInput
                    name={['content', 'templateParams', 'content2']}
                    label="富文本2"
                    required
                    richTextProps={{
                      extraDataName: ['content', 'paramsDescription'],
                      autofocus: true,
                      placeholder: '请输入content2',
                      onParamClick: (data) => {
                        setActionData({
                          type: 'link',
                          ...data,
                        });
                      },
                    }}
                  /> */}
                  {/* <FormRichTextInput
                    name={['content', 'templateParams', 'content3']}
                    label="富文本3"
                    richTextProps={{
                      extraDataName: ['content', 'paramsDescription'],
                      lineMode: LineMode.MULTI,
                      height: 100,
                      onParamClick: (data) => {
                        setActionData({
                          type: 'link',
                          ...data,
                        });
                      },
                      onRichTextChange: (data) => {
                        form.setFieldsValue({
                          html: data.html,
                        });
                      },
                    }}
                  /> */}
                  <Form.Item label="消息内容配置">
                    <FormTemplateRichTextInput
                      name={['content', 'templateParams']}
                      template="您好，${name}先生，您本次消费获得${score}积分，总积分剩余${score_total}积分。回T退订。"
                      richTextProps={{
                        extraDataName: ['content', 'paramsDescription'],
                        onParamClick: (data) => {
                          setActionData({
                            type: 'link',
                            ...data,
                          });
                        },
                      }}
                    />
                  </Form.Item>
                  <Form.Item name="input" label="请输入">
                    <Input />
                  </Form.Item>
                </div>
                <div>
                  {/* 插入链接 */}
                  <LinkPropertiesModal />
                </div>
              </div>
              <div>
                {preview2} ---- {templateParams?.content2}
              </div>
              <div>{preview3}</div>
              <Button type="primary" htmlType="submit">
                提交数据
              </Button>
            </>
          );
        }}
      </Form.Item>
    </Form>
  );
};

const RichText = () => {
  return (
    <RichTextProvider>
      <RichTextForm />
    </RichTextProvider>
  );
};

export default RichText;
