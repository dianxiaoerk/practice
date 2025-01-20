import { _nameKey, LineMode, RichTextProvider, transformTemplateText, useRichText } from '@/components/RichTextInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';
import { Button, Form, Input } from '@antd';
import { FormRichTextInput } from '@/components/RichTextInput';

const RichTextForm = () => {
  const [form] = Form.useForm();
  const { setActionData } = useRichText();

  return (
    <Form
      form={form}
      initialValues={{
        content: {
          templateParams: {
            content: '23423{{_link_1}}sdlijgsjsijf就',
          },
          paramsDescription: { _link_1: { link: 'hahahhehehhe', [_nameKey]: 'hahahhehehhe' } },
        },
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
              <Button onClick={() => form.resetFields()}>清空</Button>
              <div className={styles.richTextWrapper}>
                <div>
                  <h4>纯文本预览：{preview1}</h4>
                  <h4>HTML预览：{html}</h4>
                  <h4>保存的值：{templateParams?.content}</h4>
                  <h4>paramsDescription：{JSON.stringify(currentParamsDescription)}</h4>
                </div>
                <div>
                  <FormRichTextInput
                    name={['content', 'templateParams', 'content']}
                    label="富文本"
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
                  />
                  <FormRichTextInput
                    name={['content', 'templateParams', 'content2']}
                    label="富文本2"
                    richTextProps={{
                      extraDataName: ['content', 'paramsDescription'],
                      autofocus: true,
                      placeholder: '请输入',
                      onParamClick: (data) => {
                        setActionData({
                          type: 'link',
                          ...data,
                        });
                      },
                    }}
                  />
                  <FormRichTextInput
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
                  />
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
