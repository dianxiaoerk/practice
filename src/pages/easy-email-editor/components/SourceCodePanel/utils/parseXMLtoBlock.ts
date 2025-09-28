import { IBlockData, AdvancedType, BasicType } from 'easy-email-core';

export function parseXMLtoBlock(element: Element): IBlockData {
  const tagName = element.tagName.toLowerCase();

  // 基础类型映射
  const typeMap: { [key: string]: string } = {
    mjml: BasicType.PAGE,
    'mj-body': BasicType.WRAPPER,
    'mj-section': BasicType.SECTION,
    'mj-column': BasicType.COLUMN,
    'mj-text': AdvancedType.TEXT,
    'mj-image': AdvancedType.IMAGE,
    'mj-button': AdvancedType.BUTTON,
    'mj-divider': AdvancedType.DIVIDER,
    'mj-spacer': AdvancedType.SPACER,
    'mj-social': AdvancedType.SOCIAL,
    'mj-navbar': AdvancedType.NAVBAR,
    'mj-hero': AdvancedType.HERO,
    'mj-wrapper': AdvancedType.WRAPPER,
    'mj-group': AdvancedType.GROUP,
    'mj-carousel': AdvancedType.CAROUSEL,
    'mj-accordion': AdvancedType.ACCORDION,
    'mj-accordion-element': AdvancedType.ACCORDION_ELEMENT,
    'mj-accordion-text': AdvancedType.ACCORDION_TEXT,
    'mj-accordion-title': AdvancedType.ACCORDION_TITLE,
    'mj-table': AdvancedType.TABLE,
    'mj-raw': AdvancedType.RAW,
  };

  const type = typeMap[tagName] || AdvancedType.TEXT;

  // 解析属性
  const attributes: { [key: string]: any } = {};
  for (let i = 0; i < element.attributes.length; i++) {
    const attr = element.attributes[i];
    attributes[attr.name] = attr.value;
  }

  // 解析子元素
  const children: IBlockData[] = [];
  for (let i = 0; i < element.children.length; i++) {
    const child = element.children[i];
    if (child.nodeType === Node.ELEMENT_NODE) {
      children.push(parseXMLtoBlock(child as Element));
    }
  }

  // 处理文本内容
  let value = '';
  if (type === AdvancedType.TEXT || type === AdvancedType.BUTTON) {
    value = element.textContent || '';
  }

  return {
    type,
    data: {
      value,
    },
    attributes,
    children,
  };
}
