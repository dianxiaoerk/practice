import { Collapse } from '@arco-design/web-react';
import _ from 'lodash';
import { Col, Form, Row } from '@antd';
import { AttributeSettingItem } from '../components/AtrributeSettingItem';
import { AttributePanelConfigItem } from '../components/type';
import { Fragment } from 'react';
import { ATTRIBUTE_TYPE } from '../components/enum';
import { RadioAttribute } from '../components/RadioAttribute';
import { Elements } from '../components/Elements';
import { IBlockData } from 'easy-email-core';
import { useGetOptionsConfigs } from './useGetOptionsConfigs';
import { PaddingSetting } from '../components/PaddingSetting';

export const useRenderColumns = () => {
  return (configs: AttributePanelConfigItem[], focusBlock: IBlockData<any, any>) => {
    const { modeOptions } = useGetOptionsConfigs(focusBlock);
    // 确保所有面板默认展开
    const defaultActiveKeys = configs?.map((item) => item.label) || [];

    return (
      <>
        <Collapse defaultActiveKey={defaultActiveKeys} activeKey={defaultActiveKeys}>
          {configs.map((config) => (
            <Collapse.Item key={config.label} name={config.label} header={config.label} contentStyle={{ padding: '16px' }}>
              {_.isArray(config.children) ? (
                <Row gutter={[16, 0]}>
                  {config.children.map((item) => {
                    const colSpan = item.full ? 24 : 12;

                    if (item.type === ATTRIBUTE_TYPE.ALIGN) {
                      return (
                        <Fragment key={item.type}>
                          <RadioAttribute
                            options={['left', 'center', 'right'].map((item) => ({
                              label: item,
                              value: item,
                            }))}
                            config={item}
                          />
                        </Fragment>
                      );
                    }

                    if (item.type === ATTRIBUTE_TYPE.FONT_STYLE) {
                      return (
                        <Fragment key={item.type}>
                          <RadioAttribute
                            options={[
                              {
                                label: 'Normal',
                                value: 'normal',
                              },
                              {
                                label: 'Italic',
                                value: 'italic',
                              },
                            ]}
                            config={item}
                          />
                        </Fragment>
                      );
                    }
                    if (item.type === ATTRIBUTE_TYPE.MODE) {
                      return (
                        <Fragment key={item.type}>
                          <RadioAttribute options={modeOptions} config={item} />
                        </Fragment>
                      );
                    }

                    if ([ATTRIBUTE_TYPE.PADDING, ATTRIBUTE_TYPE.INNER_PADDING].includes(item.type)) {
                      return (
                        <Fragment key={item.type}>
                          <PaddingSetting config={item} />
                        </Fragment>
                      );
                    }
                    if (item.type === ATTRIBUTE_TYPE.ELEMENTS) {
                      return (
                        <Col span={24} key={item.type}>
                          <Form.Item dependencies={[item.type]} noStyle>
                            {({ getFieldValue }) => {
                              return <Elements config={item} data={getFieldValue(item.type)} />;
                            }}
                          </Form.Item>
                        </Col>
                      );
                    }
                    return (
                      <Col span={colSpan} key={item.type}>
                        <AttributeSettingItem config={item} />
                      </Col>
                    );
                  })}
                </Row>
              ) : (
                config.children
              )}
            </Collapse.Item>
          ))}
        </Collapse>
      </>
    );
  };
};
