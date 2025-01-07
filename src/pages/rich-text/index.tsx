import { LineMode, RichTextInput } from '@/components/RichTextInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';
import { Form, Input } from '@antd';
import { RichTextProvider, useRichText } from '../../components/RichTextInput/context';
import { transformTemplateText } from '@/components/RichTextInput/utils';

const RichTextForm = () => {
  const [form] = Form.useForm();
  const { setActionData } = useRichText();

  return (
    <Form
      form={form}
      initialValues={{
        content: {
          templateParams: {
            content:
              '23423{{_link_1}}sdlijgsjsijf就死精神分裂司法解释收到了福建省芙丽芳丝飞机送大礼飞机说法i老大手机烦死啦司法拘留所发生的里发就发送大礼代发',
            content3:
              '23423{{_link_1}}sdlijgsjsijf就死精神分裂司法解释收到了福建省芙丽芳丝飞机送大礼飞机说法i老大手机烦死啦司法拘留所发生的里发就发送大礼代发',
          },
          paramsDescription: { _link_1: { frontName: 'hahahhehehhe' } },
        },
      }}
    >
      <Form.Item noStyle shouldUpdate>
        {(form) => {
          const content = form.getFieldValue('content') || {};
          const html = form.getFieldValue('html') || '';
          // eslint-disable-next-line no-console
          console.log(content, 'content');
          const { templateParams = { content: '' }, paramsDescription = {} } = content;
          const preview = transformTemplateText(templateParams?.content, paramsDescription);
          return (
            <div className={styles.richTextWrapper}>
              <div>
                <h4>纯文本预览：{preview}</h4>
                <h4>HTML预览：{html}</h4>
                <h4>保存的值：{templateParams?.content}</h4>
                <h4>paramsDescription：{JSON.stringify(paramsDescription)}</h4>
              </div>
              <div>
                <Form.Item name={['content', 'templateParams', 'content']} label="富文本">
                  <RichTextInput
                    extraData={paramsDescription}
                    onRichTextChange={({ extraData, html }) => {
                      form.setFields([
                        {
                          name: ['content', 'paramsDescription'],
                          value: {
                            ...extraData,
                          },
                        },
                        {
                          name: 'html',
                          value: html,
                        },
                      ]);
                    }}
                    onParamClick={(data) => {
                      setActionData({
                        type: 'link',
                        ...data,
                      });
                    }}
                  />
                </Form.Item>
                <Form.Item name={['content', 'templateParams', 'content2']} label="富文本2">
                  <RichTextInput
                    extraData={paramsDescription}
                    onRichTextChange={({ extraData, html }) => {
                      form.setFields([
                        {
                          name: ['content', 'paramsDescription'],
                          value: {
                            ...extraData,
                          },
                        },
                        {
                          name: 'html',
                          value: html,
                        },
                      ]);
                    }}
                    onParamClick={(data) => {
                      setActionData({
                        type: 'link',
                        ...data,
                      });
                    }}
                  />
                </Form.Item>
                <Form.Item name={['content', 'templateParams', 'content3']} label="富文本3">
                  <RichTextInput
                    extraData={paramsDescription}
                    lineMode={LineMode.MULTI}
                    height={100}
                    onRichTextChange={({ extraData, html }) => {
                      form.setFields([
                        {
                          name: ['content', 'paramsDescription'],
                          value: {
                            ...extraData,
                          },
                        },
                        {
                          name: 'html',
                          value: html,
                        },
                      ]);
                    }}
                    onParamClick={(data) => {
                      setActionData({
                        type: 'link',
                        ...data,
                      });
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
