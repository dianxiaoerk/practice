import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { CustomButtonNodeView } from './CustomButtonNodeView';

export interface CustomButtonAttributes {
  text: string;
  width: number;
  height: number;
  backgroundColor: string;
  backgroundImage: string;
  backgroundType: 'color' | 'image';
  color: string;
  borderRadius: number;
  href: string;
  fontSize: number;
  underline: boolean;
  strikethrough: boolean;
  key: string;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    customButton: {
      insertButton: (attributes?: Partial<CustomButtonAttributes>) => ReturnType;
      updateButton: (attributes: Partial<CustomButtonAttributes>) => ReturnType;
    };
  }
}

export const CustomButtonExtension = Node.create<{}, CustomButtonAttributes>({
  name: 'customButton',
  inline: true,
  group: 'inline',
  atom: true,
  addAttributes() {
    return {
      text: {
        default: '按钮',
        parseHTML: (element) => element.textContent || '按钮',
        // text 属性不需要在 renderHTML 中处理，因为它会直接用作节点内容
      },
      width: {
        default: 120,
        parseHTML: (element) => parseInt(element.getAttribute('data-width') || '120'),
        renderHTML: (attributes) => ({
          'data-width': attributes.width,
        }),
      },
      height: {
        default: 40,
        parseHTML: (element) => parseInt(element.getAttribute('data-height') || '40'),
        renderHTML: (attributes) => ({
          'data-height': attributes.height,
        }),
      },
      backgroundColor: {
        default: '#1890ff',
        parseHTML: (element) => element.getAttribute('data-background-color') || '#1890ff',
        renderHTML: (attributes) => ({
          'data-background-color': attributes.backgroundColor,
        }),
      },
      backgroundImage: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-background-image') || '',
        renderHTML: (attributes) => ({
          'data-background-image': attributes.backgroundImage,
        }),
      },
      backgroundType: {
        default: 'color',
        parseHTML: (element) => element.getAttribute('data-background-type') || 'color',
        renderHTML: (attributes) => ({
          'data-background-type': attributes.backgroundType,
        }),
      },
      color: {
        default: '#ffffff',
        parseHTML: (element) => element.getAttribute('data-color') || '#ffffff',
        renderHTML: (attributes) => ({
          'data-color': attributes.color,
        }),
      },
      borderRadius: {
        default: 4,
        parseHTML: (element) => parseInt(element.getAttribute('data-border-radius') || '4'),
        renderHTML: (attributes) => ({
          'data-border-radius': attributes.borderRadius,
        }),
      },
      href: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-href') || '',
        renderHTML: (attributes) => ({
          'data-href': attributes.href,
        }),
      },
      key: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-key') || '',
        renderHTML: (attributes) => ({
          'data-key': attributes.key,
        }),
      },
      fontSize: {
        default: 14,
        parseHTML: (element) => parseInt(element.getAttribute('data-font-size') || '14'),
        renderHTML: (attributes) => ({
          'data-font-size': attributes.fontSize,
        }),
      },
      underline: {
        default: false,
        parseHTML: (element) => element.getAttribute('data-underline') === 'true',
        renderHTML: (attributes) => ({
          'data-underline': attributes.underline,
        }),
      },
      strikethrough: {
        default: false,
        parseHTML: (element) => element.getAttribute('data-strikethrough') === 'true',
        renderHTML: (attributes) => ({
          'data-strikethrough': attributes.strikethrough,
        }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-type="custom-button"]',
        getAttrs: (element) => {
          if (typeof element === 'string') return {};

          // 解析样式中的颜色，优先使用样式中的颜色
          const style = element.getAttribute('style') || '';
          const colorMatch = style.match(/color:\s*([^;]+)/);
          const textColor = colorMatch ? colorMatch?.[1]?.trim() : null;

          return {
            color: textColor || element.getAttribute('data-color') || '#ffffff',
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const {
      text = '按钮',
      width = 120,
      height = 40,
      backgroundColor = '#1890ff',
      backgroundImage = '',
      backgroundType = 'color',
      color = '#ffffff',
      borderRadius = 4,
      href = '',
      fontSize = 14,
      underline = false,
      strikethrough = false,
      ...otherAttrs
    } = HTMLAttributes;

    // 构建文本装饰样式
    const textDecorations = [];
    if (underline) textDecorations.push('underline');
    if (strikethrough) textDecorations.push('line-through');
    const textDecorationStyle = textDecorations.length > 0 ? textDecorations.join(' ') : 'none';

    // 根据背景类型构建背景样式
    const backgroundStyles = [];
    if (backgroundType === 'image' && backgroundImage) {
      backgroundStyles.push(`background-image: url(${backgroundImage})`);
      backgroundStyles.push(`background-size: cover`);
      backgroundStyles.push(`background-position: center`);
      backgroundStyles.push(`background-repeat: no-repeat`);
      backgroundStyles.push(`background-color: transparent`);
    } else {
      backgroundStyles.push(`background-color: ${backgroundColor}`);
    }

    const buttonStyle = [
      `display: inline-block`,
      `width: ${width}px`,
      `height: ${height}px`,
      ...backgroundStyles,
      `color: ${color}`,
      `border-radius: ${borderRadius}px`,
      `text-align: center`,
      `line-height: ${height}px`,
      `text-decoration: ${textDecorationStyle}`,
      `border: none`,
      `cursor: pointer`,
      `font-size: ${fontSize}px`,
      `font-weight: 500`,
      `user-select: none`,
    ].join('; ');

    const attributes = mergeAttributes(otherAttrs, {
      'data-type': 'custom-button',
      style: buttonStyle,
    });

    if (href) {
      // 如果有链接，渲染为 a 标签
      return ['a', mergeAttributes(attributes, { href }), text];
    } else {
      // 否则渲染为 span 标签
      return ['span', attributes, text];
    }
  },

  addNodeView() {
    return ReactNodeViewRenderer(CustomButtonNodeView);
  },

  addCommands() {
    return {
      insertButton:
        (attributes = {}) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: attributes,
          });
        },
      updateButton:
        (attributes) =>
        ({ commands }) => {
          return commands.updateAttributes(this.name, attributes);
        },
    };
  },
});
