import { FC } from 'react';
import { Col, Form, Radio } from '@antd';
import { AttributeItem } from './type';

type RadioAttributeProps = {
  options: { label: string; value: string }[];
  config: AttributeItem;
};

export const RadioAttribute: FC<RadioAttributeProps> = ({ config, options = [] }) => {
  return (
    <>
      <Col span={24}>{config.label || config.type}</Col>
      <Col span={24}>
        <Form.Item name={config.type}>
          <Radio.Group options={options} />
        </Form.Item>
      </Col>
    </>
  );
};
