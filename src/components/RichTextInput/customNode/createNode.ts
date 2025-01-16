import { Node } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';

export interface CreateCustomNodeOptions {
  name: string;
  component: React.ComponentType<any>;
}

/**
 * 创建自定义富文本节点
 */
export const createCustomRichNode = ({ name, component }: CreateCustomNodeOptions) => {
  return Node.create({
    name,
    group: 'inline',
    inline: true,
    selectable: true,
    atom: true,

    addAttributes() {
      return {
        _content: { default: '' },
        _name: { default: '' },
        _extra: { default: '' },
      };
    },

    parseHTML() {
      return [
        {
          tag: 'span[data-custom-tag]',
          getAttrs: (element) => {
            if (typeof element === 'string' || element.getAttribute('data-type') !== name) {
              return false;
            }

            const attrs = ['_content', '_name', '_extra'];
            return Object.fromEntries(attrs.map((attr) => [attr, element.getAttribute(attr)]));
          },
        },
      ];
    },

    renderHTML({ HTMLAttributes }) {
      return ['span', { ...HTMLAttributes, 'data-custom-tag': '', 'data-type': name }, ''];
    },

    addNodeView() {
      return ReactNodeViewRenderer(component);
    },
  });
};
