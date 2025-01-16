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
        content: { default: '' },
        _name: { default: '' },
        _extra: { default: '' },
      };
    },

    parseHTML() {
      return [
        {
          tag: 'span[data-custom-tag]',
          getAttrs: (element) => {
            if (typeof element === 'string') return false;
            if (element.getAttribute('data-type') !== name) return false;
            return {
              content: element.getAttribute('content'),
              _name: element.getAttribute('_name'),
              _extra: element.getAttribute('_extra'),
            };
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
