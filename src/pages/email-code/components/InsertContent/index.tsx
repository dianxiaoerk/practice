import { FC } from 'react';
import { InsertImage } from '../EmailCode/MenuBar/InsertImage';
import { Space } from '@antd';
import { InsertTable } from '../EmailCode/MenuBar/InsertTable';
import { Hyperlinks } from '../EmailCode/MenuBar/Hyperlinks';
import { InsertButton } from '../EmailCode/MenuBar/InsertButton';

export const InsertContent: FC = () => {
  return (
    <div>
      <div>插入</div>
      <Space wrap>
        <InsertImage>
          <span>图片</span>
        </InsertImage>
        <Hyperlinks allowDirectInsert={true}>
          <span>文本链接</span>
        </Hyperlinks>
        <InsertButton>
          <span>按钮</span>
        </InsertButton>
        <InsertTable>
          <span>表格</span>
        </InsertTable>
      </Space>
    </div>
  );
};
