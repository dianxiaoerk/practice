import { FC } from 'react';
import { InsertImage } from '../EmailCode/MenuBar/InsertImage';
import { Space } from '@antd';

export const InsertContent: FC = () => {
  return (
    <div>
      <div>插入</div>
      <Space wrap>
        <InsertImage>
          <span>图片</span>
        </InsertImage>
        <span>文本链接</span>
        <span>按钮</span>
        <span>表格</span>
      </Space>
    </div>
  );
};
