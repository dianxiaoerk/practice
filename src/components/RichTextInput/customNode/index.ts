import { Node } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { ComponentType } from 'react';
import { NodeViewProps } from '@tiptap/core';

type CreateCustomRichNodeOptions = {
  name?: string;
  atom?: boolean;
  className?: string;
  component: ComponentType<NodeViewProps>;
};

export const createCustomRichNode = ({ name = 'custom', atom = true, component }: CreateCustomRichNodeOptions) => {
  return Node.create({
    name, // 节点名称
    group: 'inline', // 定义为内联节点
    inline: true, // 确保节点是内联显示的
    atom, // 将其视为一个整体，无法分割
    // 禁止编辑行为
    selectable: false,
    draggable: false,
    isolating: true, // 节点内部隔离

    addAttributes() {
      return {
        content: '',
        name: '',
        ['extra-data']: {},
        other: {},
      };
    },

    parseHTML() {
      return [
        {
          tag: 'span[data-custom-tag]', // 定义节点的 HTML 标记
        },
      ];
    },

    renderHTML({ HTMLAttributes }) {
      return [
        'span',
        {
          ...HTMLAttributes,
          'data-custom-tag': true, // 标记为自定义节点
          class: HTMLAttributes.className,
        },
        HTMLAttributes.content,
      ];
    },

    addNodeView() {
      if (!component) {
        throw new Error('Component is required for React NodeView');
      }
      return ReactNodeViewRenderer(component);
    },
  });
};
