import { useState } from 'react';
import { RichInput } from '@/components/RichInput';
import styles from './index.less';
import { LinkPropertiesModal } from './components/LinkPropertiesModal';

const RichText = () => {
  const [content, setContent] = useState({ text: '', html: '' });

  return (
    <div className={styles.richTextWrapper}>
      <div>
        <h4>纯文本预览：</h4>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.text}</pre>
        <h4>HTML预览：</h4>
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{content.html}</pre>
      </div>
      <div>
        <RichInput
          onChange={(value) => {
            setContent(value);
          }}
        />
      </div>
      <div>
        {/* 插入链接 */}
        <LinkPropertiesModal />
      </div>
    </div>
  );
};

export default RichText;
