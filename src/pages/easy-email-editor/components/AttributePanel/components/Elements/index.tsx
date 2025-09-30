import { Col, Form, Input } from '@antd';
import { AttributeItem } from '../type';
import { FC } from 'react';
import { Row } from '@antd';
import styles from './index.less';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';

type Element = {
  href: string;
  target: string;
  src: string;
  content: string;
};

type ElementsProps = {
  config: AttributeItem;
  data: Element[];
};

export const Elements: FC<ElementsProps> = ({ config }) => {
  return (
    <Form.List name={config.type}>
      {(fields, { add, remove }) => {
        return fields.map((field, index) => {
          return (
            <div className={styles.itemWrapper} key={field.name}>
              <div className={styles.itemTitle}>
                <span>Item {++index}</span>
                <span>
                  <PlusOutlined onClick={() => add({ target: '_blank' })} />
                  <MinusOutlined style={{ marginLeft: 8 }} onClick={() => remove(field.name)} />
                </span>
              </div>
              <Row className={styles.itemContent} gutter={[16, 0]}>
                <Col span={24}>
                  <Form.Item name={[field.name, 'src']}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name={[field.name, 'content']} label={'Content'}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name={[field.name, 'href']} label={'Link'}>
                    <Input />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          );
        });
      }}
    </Form.List>
  );
};
