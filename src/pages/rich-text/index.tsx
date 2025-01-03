import { RichTextInput, RichTextInputInstance } from '@/components/RichTextInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';
import { useRef } from 'react';
import { Form } from '@antd';

const RichText = () => {
  // const [content, setContent] = useState({ text: '', html: '' });
  const richTextRef = useRef<RichTextInputInstance>(null);
  const [form] = Form.useForm();

  return (
    <Form form={form}>
      <div className={styles.richTextWrapper}>
        <div>
          <h4>纯文本预览：</h4>
          {/* <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.text}</pre> */}
          <h4>HTML预览：</h4>
          {/* <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.html}</pre> */}
        </div>
        <div>
          <Form.Item name="richText" label="富文本">
            <RichTextInput ref={richTextRef} />
          </Form.Item>
        </div>
        <div>
          {/* 插入链接 */}
          <LinkPropertiesModal richTextRef={richTextRef} />
        </div>
      </div>
    </Form>
  );
};

export default RichText;
