import { AdvancedType, BasicType, IBlockData } from 'easy-email-core';
import { AttributePanelConfigItem } from '../components/type';
import { ATTRIBUTE_TYPE } from '../components/enum';

export const useGetPanelConfigList = () => {
  return (focusBlock: IBlockData<any, any>): AttributePanelConfigItem[] | null => {
    switch (focusBlock.type) {
      case BasicType.PAGE:
        return [
          {
            label: 'Theme Setting',
            children: [
              {
                type: ATTRIBUTE_TYPE.WIDTH,
                full: true,
              },
              {
                type: ATTRIBUTE_TYPE.FONT_FAMILY,
              },
              {
                type: ATTRIBUTE_TYPE.FONT_SIZE,
                unit: 'px',
              },
              {
                type: ATTRIBUTE_TYPE.LINE_HEIGHT,
              },
              {
                type: ATTRIBUTE_TYPE.FONT_WEIGHT,
              },
              {
                type: ATTRIBUTE_TYPE.TEXT_COLOR,
              },
              {
                type: ATTRIBUTE_TYPE.BACKGROUND_COLOR,
              },
              {
                type: ATTRIBUTE_TYPE.CONTENT_BACKGROUND_COLOR,
                full: true,
              },
              {
                type: ATTRIBUTE_TYPE.USER_STYLE,
                name: [ATTRIBUTE_TYPE.USER_STYLE, 'content'],
                full: true,
              },
            ],
          },
        ];
      case BasicType.TEXT:
      case AdvancedType.TEXT:
        return [
          {
            label: 'Dimension',
            children: [
              { type: ATTRIBUTE_TYPE.HEIGHT, full: true },
              {
                type: ATTRIBUTE_TYPE.PADDING,
                full: true,
              },
            ],
          },
          {
            label: 'Color',
            children: [{ type: ATTRIBUTE_TYPE.COLOR }, { type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR }],
          },
          {
            label: 'Typography',
            children: [
              { type: ATTRIBUTE_TYPE.FONT_FAMILY },
              { type: ATTRIBUTE_TYPE.FONT_SIZE, unit: 'px' },
              { type: ATTRIBUTE_TYPE.LINE_HEIGHT },
              { type: ATTRIBUTE_TYPE.LETTER_SPACING },
              { type: ATTRIBUTE_TYPE.TEXT_DECORATION },
              { type: ATTRIBUTE_TYPE.FONT_WEIGHT },
              { type: ATTRIBUTE_TYPE.ALIGN },
              { type: ATTRIBUTE_TYPE.FONT_STYLE },
            ],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.BUTTON:
      case AdvancedType.BUTTON:
        return [
          {
            label: 'Setting',
            children: [
              {
                type: ATTRIBUTE_TYPE.CONTENT,
                full: true,
              },
              { type: ATTRIBUTE_TYPE.HREF },
              { type: ATTRIBUTE_TYPE.TARGET },
            ],
          },
          {
            label: 'Dimension',
            children: [
              { type: ATTRIBUTE_TYPE.WIDTH },
              { type: ATTRIBUTE_TYPE.FONT_WEIGHT },
              {
                type: ATTRIBUTE_TYPE.PADDING,
                full: true,
              },
              {
                type: ATTRIBUTE_TYPE.INNER_PADDING,
                full: true,
              },
            ],
          },
          {
            label: 'Color',
            children: [
              { type: ATTRIBUTE_TYPE.COLOR },
              { type: ATTRIBUTE_TYPE.BACKGROUND_COLOR },
              { type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR },
            ],
          },
          {
            label: 'Typography',
            children: [
              { type: ATTRIBUTE_TYPE.FONT_FAMILY },
              { type: ATTRIBUTE_TYPE.FONT_SIZE, unit: 'px' },
              { type: ATTRIBUTE_TYPE.FONT_WEIGHT },
              { type: ATTRIBUTE_TYPE.LINE_HEIGHT },
              { type: ATTRIBUTE_TYPE.TEXT_DECORATION },
              { type: ATTRIBUTE_TYPE.LETTER_SPACING },
              { type: ATTRIBUTE_TYPE.ALIGN },
              { type: ATTRIBUTE_TYPE.FONT_STYLE },
            ],
          },
          {
            label: 'Border',
            children: [{ type: ATTRIBUTE_TYPE.BORDER }, { type: ATTRIBUTE_TYPE.BORDER_RADIUS }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.IMAGE:
      case AdvancedType.IMAGE:
        return [
          {
            label: 'Setting',
            children: [
              {
                type: ATTRIBUTE_TYPE.SRC,
                label: 'Url', //图片地址
                full: true,
                tips: '图片后缀应为 .jpg、.jpeg、.png、.gif 等格式，否则可能无法正常显示。', //The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally.
              },
              {
                type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR,
                label: 'Background color', //容器背景
                full: true,
              },
              {
                type: ATTRIBUTE_TYPE.ALT,
                label: 'alt', //文本说明
              },
              {
                type: ATTRIBUTE_TYPE.TITLE,
                label: 'title', //标题
              },
            ],
          },
          {
            label: 'Link',
            children: [
              {
                type: ATTRIBUTE_TYPE.HREF,
                label: 'Href', //跳转地址
              },
              {
                type: ATTRIBUTE_TYPE.TARGET,
                label: 'Target', //跳转方式
              },
            ],
          },
          {
            label: 'Dimension',
            children: [
              { type: ATTRIBUTE_TYPE.WIDTH },
              { type: ATTRIBUTE_TYPE.HEIGHT },
              { type: ATTRIBUTE_TYPE.PADDING },
              { type: ATTRIBUTE_TYPE.ALIGN },
            ],
          },
          {
            label: 'Border',
            children: [{ type: ATTRIBUTE_TYPE.BORDER }, { type: ATTRIBUTE_TYPE.BORDER_RADIUS }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.DIVIDER:
      case AdvancedType.DIVIDER:
        return [
          {
            label: 'Dimension',
            children: [
              {
                type: ATTRIBUTE_TYPE.WIDTH,
                full: true,
              },
              { type: ATTRIBUTE_TYPE.ALIGN },
              { type: ATTRIBUTE_TYPE.PADDING },
            ],
          },
          {
            label: 'Border',
            children: [{ type: ATTRIBUTE_TYPE.BORDER }],
          },
          {
            label: 'background',
            children: [{ type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR, full: true }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.SPACER:
      case AdvancedType.SPACER:
        return [
          {
            label: 'Dimension',
            children: [{ type: ATTRIBUTE_TYPE.HEIGHT, full: true }, { type: ATTRIBUTE_TYPE.PADDING }],
          },
          {
            label: 'background',
            children: [{ type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR, full: true }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.SECTION:
      case AdvancedType.SECTION:
        return [
          {
            label: 'Dimension',
            children: [
              {
                type: ATTRIBUTE_TYPE.GROUP,
                label: 'Group',
                full: true,
              },
              { type: ATTRIBUTE_TYPE.FULL_WIDTH, full: true },
              { type: ATTRIBUTE_TYPE.PADDING },
            ],
          },
          {
            label: 'Background',
            children: [
              {
                type: ATTRIBUTE_TYPE.BACKGROUND_URL,
                full: true,
                tips: '图片后缀应为 .jpg、.jpeg、.png、.gif 等格式，否则可能无法正常显示。', //The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally.
              },
              { type: ATTRIBUTE_TYPE.BACKGROUND_COLOR },
              { type: ATTRIBUTE_TYPE.BACKGROUND_REPEAT },
              { type: ATTRIBUTE_TYPE.BACKGROUND_SIZE, full: true },
            ],
          },
          {
            label: 'Border',
            children: [{ type: ATTRIBUTE_TYPE.BORDER }, { type: ATTRIBUTE_TYPE.BORDER_RADIUS }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true, label: 'Class name' }],
          },
        ];

      case BasicType.GROUP:
      case AdvancedType.GROUP:
        return [
          {
            label: 'Dimension',
            children: [{ type: ATTRIBUTE_TYPE.WIDTH }, { type: ATTRIBUTE_TYPE.VERTICAL_ALIGN }],
          },
          {
            label: 'Background',
            children: [{ type: ATTRIBUTE_TYPE.BACKGROUND_COLOR }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.COLUMN:
      case AdvancedType.COLUMN:
        return [
          {
            label: 'Dimension',
            children: [{ type: ATTRIBUTE_TYPE.WIDTH }, { type: ATTRIBUTE_TYPE.VERTICAL_ALIGN }, { type: ATTRIBUTE_TYPE.PADDING }],
          },
          {
            label: 'Background',
            children: [{ type: ATTRIBUTE_TYPE.BACKGROUND_COLOR }],
          },
          {
            label: 'Border',
            children: [{ type: ATTRIBUTE_TYPE.BORDER }, { type: ATTRIBUTE_TYPE.BORDER_RADIUS }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.SOCIAL:
      case AdvancedType.SOCIAL:
        return [
          {
            label: 'Setting',
            children: [{ type: ATTRIBUTE_TYPE.MODE }, { type: ATTRIBUTE_TYPE.ALIGN }],
          },
          {
            label: 'Typography',
            children: [
              { type: ATTRIBUTE_TYPE.FONT_FAMILY },
              { type: ATTRIBUTE_TYPE.FONT_SIZE },
              { type: ATTRIBUTE_TYPE.FONT_WEIGHT },
              { type: ATTRIBUTE_TYPE.LINE_HEIGHT },
              { type: ATTRIBUTE_TYPE.COLOR },
              { type: ATTRIBUTE_TYPE.CONTAINER_BACKGROUND_COLOR, label: 'Background color' },
              { type: ATTRIBUTE_TYPE.TEXT_DECORATION },
              { type: ATTRIBUTE_TYPE.FONT_STYLE },
            ],
          },
          {
            label: 'Social item',
            children: [{ type: ATTRIBUTE_TYPE.ELEMENTS }],
          },
          {
            label: 'Dimension',
            children: [{ type: ATTRIBUTE_TYPE.ICON_SIZE }],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];

      case BasicType.HERO:
      case AdvancedType.HERO:
        return [
          {
            label: 'Dimension',
            children: [
              {
                type: ATTRIBUTE_TYPE.MODE,
                full: true,
              },
              { type: ATTRIBUTE_TYPE.WIDTH },
              { type: ATTRIBUTE_TYPE.HEIGHT },
              { type: ATTRIBUTE_TYPE.PADDING },
            ],
          },
          {
            label: 'Background',
            children: [
              {
                type: ATTRIBUTE_TYPE.BACKGROUND_URL,
                full: true,
                tips: '图片后缀应为 .jpg、.jpeg、.png、.gif 等格式，否则可能无法正常显示。', //The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally.
              },
              { type: ATTRIBUTE_TYPE.BACKGROUND_WIDTH },
              { type: ATTRIBUTE_TYPE.BACKGROUND_HEIGHT },
              { type: ATTRIBUTE_TYPE.BACKGROUND_POSITION },
              { type: ATTRIBUTE_TYPE.BORDER_RADIUS },
              { type: ATTRIBUTE_TYPE.BACKGROUND_COLOR },
            ],
          },
          {
            label: 'Extra',
            children: [{ type: ATTRIBUTE_TYPE.CSS_CLASS, full: true }],
          },
        ];
      case AdvancedType.NAVBAR:
      case AdvancedType.ACCORDION:
      case AdvancedType.CAROUSEL:
      case AdvancedType.TABLE:
      case AdvancedType.WRAPPER:
      case AdvancedType.GROUP:
        return null;
      default:
        return null;
    }
  };
};
