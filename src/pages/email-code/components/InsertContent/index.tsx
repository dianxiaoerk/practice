import { FC, RefObject } from 'react';
import { InsertImage } from '../EmailCode/MenuBar/InsertImage';
import { Space } from '@antd';
import { InsertTable } from '../EmailCode/MenuBar/InsertTable';
import { Hyperlinks } from '../EmailCode/MenuBar/Hyperlinks';
import { InsertButton } from '../EmailCode/MenuBar/InsertButton';
import { EmailCodeRef } from '../EmailCode';
import { Spin } from '@antd';

interface InsertContentProps {
  emailCodeRef: RefObject<EmailCodeRef>;
}

export const InsertContent: FC<InsertContentProps> = ({ emailCodeRef }) => {
  const { editor, editorState, paramConfigs } = emailCodeRef.current || {};
  if (!editor) {
    return <Spin spinning={!editor} />;
  }
  return (
    <div>
      <div>插入</div>
      <Space wrap>
        <InsertImage editor={editor} editorState={editorState}>
          <span>图片</span>
        </InsertImage>
        <Hyperlinks allowDirectInsert={true} editor={editor} editorState={editorState} paramConfigs={paramConfigs}>
          <span>文本链接</span>
        </Hyperlinks>
        <InsertButton editor={editor} editorState={editorState}>
          <span>按钮</span>
        </InsertButton>
        <InsertTable editor={editor} editorState={editorState}>
          <span>表格</span>
        </InsertTable>
      </Space>
    </div>
  );
};
