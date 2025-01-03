import { RichTextInput, RichTextInputInstance } from '@/components/RichTextInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';
import { useRef } from 'react';
import { Form, Input } from '@antd';
import { RichTextProvider, useRichText } from './context';
import { transformTemplateText } from '@/components/RichTextInput/utils';

const RichTextForm = () => {
  // const [content, setContent] = useState({ text: '', html: '' });
  const richTextRef = useRef<RichTextInputInstance>(null);
  const [form] = Form.useForm();
  const { setActionData } = useRichText();

  return (
    <Form
      form={form}
      initialValues={{
        content: { templateParams: { content: '23423{{_link_1}}' }, paramsDescription: { _link_1: { frontName: 'hahahhehehhe' } } },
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
                {/* <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.text}</pre> */}
                <h4>HTML预览：{templateParams?.content}</h4>
                {/* <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.html}</pre> */}
                <h4>保存的值：{templateParams?.content}</h4>
                {/* <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.html}</pre> */}
                <h4>paramsDescription：{JSON.stringify(paramsDescription)}</h4>
                <h4>html:{html}</h4>
              </div>
              <div>
                <Form.Item name={['content', 'templateParams', 'content']} label="富文本">
                  <RichTextInput
                    ref={richTextRef}
                    extraData={paramsDescription}
                    onRichTextChange={({ extraData, html }) => {
                      if (!extraData) {
                        form.setFields([
                          {
                            name: 'html',
                            value: html,
                          },
                        ]);

                        return;
                      }
                      form.setFields([
                        {
                          name: ['content', 'paramsDescription'],
                          value: {
                            ...paramsDescription,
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
                <LinkPropertiesModal richTextRef={richTextRef} />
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
