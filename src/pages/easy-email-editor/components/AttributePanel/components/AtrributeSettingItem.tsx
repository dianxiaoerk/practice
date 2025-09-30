import { FC } from 'react';
import { AttributeItem } from './type';
import { Form, Input, Select, Switch } from '@antd';
import styles from './index.less';
import { ATTRIBUTE_TYPE } from './enum';
import { CustomColorPicker } from './CustomColorPicker';
import { MultiFontSelector } from './MultiFontSelector';

export type AttributeSettingItemProps = {
  config: AttributeItem;
};

export const AttributeSettingItem: FC<AttributeSettingItemProps> = ({ config }) => {
  const renderItem = (config: AttributeItem) => {
    const { type } = config;
    switch (type) {
      // 文本输入框
      case ATTRIBUTE_TYPE.FONT_SIZE:
      case ATTRIBUTE_TYPE.LINE_HEIGHT:
      case ATTRIBUTE_TYPE.LETTER_SPACING:
      case ATTRIBUTE_TYPE.WIDTH:
      case ATTRIBUTE_TYPE.HEIGHT:
      case ATTRIBUTE_TYPE.BORDER_RADIUS:
      case ATTRIBUTE_TYPE.PADDING:
      case ATTRIBUTE_TYPE.CSS_CLASS:
      case ATTRIBUTE_TYPE.ALT:
      case ATTRIBUTE_TYPE.TITLE:
      case ATTRIBUTE_TYPE.SRC:
      case ATTRIBUTE_TYPE.HREF:
      case ATTRIBUTE_TYPE.ICON_SIZE:
      case ATTRIBUTE_TYPE.BACKGROUND_SIZE:
      case ATTRIBUTE_TYPE.BACKGROUND_POSITION:
      case ATTRIBUTE_TYPE.FULL_WIDTH:
        return <Input />;

      // 颜色选择器
      case ATTRIBUTE_TYPE.TEXT_COLOR:
      case ATTRIBUTE_TYPE.COLOR:
      case ATTRIBUTE_TYPE.BACKGROUND_COLOR:
      case ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR:
      case ATTRIBUTE_TYPE.CONTENT_BACKGROUND_COLOR:
        return <CustomColorPicker />;

      case ATTRIBUTE_TYPE.FONT_FAMILY:
        return <MultiFontSelector />;

      case ATTRIBUTE_TYPE.FONT_WEIGHT:
        return (
          <Select>
            <Select.Option value="100">100 - Thin</Select.Option>
            <Select.Option value="200">200 - Extra Light</Select.Option>
            <Select.Option value="300">300 - Light</Select.Option>
            <Select.Option value="400">400 - Normal</Select.Option>
            <Select.Option value="500">500 - Medium</Select.Option>
            <Select.Option value="600">600 - Semi Bold</Select.Option>
            <Select.Option value="700">700 - Bold</Select.Option>
            <Select.Option value="800">800 - Extra Bold</Select.Option>
            <Select.Option value="900">900 - Black</Select.Option>
            <Select.Option value="normal">Normal</Select.Option>
            <Select.Option value="bold">Bold</Select.Option>
            <Select.Option value="bolder">Bolder</Select.Option>
            <Select.Option value="lighter">Lighter</Select.Option>
            <Select.Option value="inherit">Inherit</Select.Option>
          </Select>
        );

      case ATTRIBUTE_TYPE.TEXT_DECORATION:
        return (
          <Select>
            <Select.Option value="none">None</Select.Option>
            <Select.Option value="underline">Underline</Select.Option>
            <Select.Option value="overline">Overline</Select.Option>
            <Select.Option value="line-through">Line through</Select.Option>
            <Select.Option value="blink">Blink</Select.Option>
            <Select.Option value="inherit">Inherit</Select.Option>
          </Select>
        );

      case ATTRIBUTE_TYPE.TARGET:
        return (
          <Select>
            <Select.Option value="_self">_self</Select.Option>
            <Select.Option value="_blank">_blank</Select.Option>
            <Select.Option value="_parent">_parent</Select.Option>
            <Select.Option value="_top">_top</Select.Option>
          </Select>
        );

      case ATTRIBUTE_TYPE.VERTICAL_ALIGN:
        return (
          <Select>
            <Select.Option value="top">Top</Select.Option>
            <Select.Option value="middle">Middle</Select.Option>
            <Select.Option value="bottom">Bottom</Select.Option>
          </Select>
        );

      case ATTRIBUTE_TYPE.MODE:
        return (
          <Select>
            <Select.Option value="horizontal">Horizontal</Select.Option>
            <Select.Option value="vertical">Vertical</Select.Option>
          </Select>
        );

      case ATTRIBUTE_TYPE.BACKGROUND_REPEAT:
        return (
          <Select>
            <Select.Option value="repeat">Repeat</Select.Option>
            <Select.Option value="no-repeat">No Repeat</Select.Option>
            <Select.Option value="repeat-x">Repeat X</Select.Option>
            <Select.Option value="repeat-y">Repeat Y</Select.Option>
          </Select>
        );

      // 开关
      case ATTRIBUTE_TYPE.GROUP:
        return <Switch />;

      // 多行文本框
      case ATTRIBUTE_TYPE.USER_STYLE:
      case ATTRIBUTE_TYPE.BACKGROUND_URL:
        return <Input.TextArea rows={3} />;

      default:
        return <Input />;
    }
  };

  return (
    <Form.Item label={config.label || config.type} name={config.type} className={styles.settingFormItemWrapper} key={config.type} extra={config.tips}>
      {renderItem(config)}
    </Form.Item>
  );
};
