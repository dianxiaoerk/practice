import { AttributeItem } from '../type';
import { FC } from 'react';
import { Col, Form } from '@antd';
import { Settings } from './Settings';

type PaddingSettingProps = {
  config: AttributeItem;
};

export const PaddingSetting: FC<PaddingSettingProps> = ({ config }) => {
  return (
    <>
      <Col span={24}>{config.label || config.type}</Col>
      <Col span={24}>
        <Form.Item name={config.type}>
          <Settings />
        </Form.Item>
      </Col>
    </>
  );
};
