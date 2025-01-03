import { Node } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { ComponentType } from 'react';
import { NodeViewProps } from '@tiptap/core';

type CustomNodeAttributes = {
  /** 节点的内容文本 */
  content: string;
  /** 节点的显示名称 */
  name: string;
  /** 额外的数据，用于扩展功能 */
  ['extra-data']: Record<string, any>;
  /** 其他自定义属性 */
  other: Record<string, any>;
};

type CreateCustomRichNodeOptions = {
  /** 节点名称，用于标识节点类型 */
  name?: string;
  /** 是否作为原子节点处理，默认为 true */
  atom?: boolean;
  /** 节点的 CSS 类名 */
  className?: string;
  /** 节点的渲染组件 */
  component: ComponentType<NodeViewProps>;
};

/**
 * 创建自定义富文本节点
 * @param options 节点配置选项
 * @returns Tiptap Node 实例
 */
export const createCustomRichNode = ({ name = 'custom', atom = true, component }: CreateCustomRichNodeOptions) => {
  return Node.create({
    /** 节点名称，用于在编辑器中标识此类型节点 */
    name,
    /** 节点分组，inline 表示这是一个行内节点 */
    group: 'inline',
    /** 设置为行内节点，可以与文本内容一起显示 */
    inline: true,
    /** 是否作为原子节点处理，设为 true 时节点不可被编辑或分割 */
    atom,
    /** 禁止节点被选中，避免用户直接编辑节点内容 */
    selectable: false,
    /** 禁止节点被拖拽，保持节点位置固定 */
    draggable: false,
    /** 隔离节点内部，使其不受外部编辑操作影响 */
    isolating: true,

    /**
     * 定义节点的属性
     * @returns 节点的默认属性值
     */
    addAttributes(): CustomNodeAttributes {
      return {
        content: '',
        name: '',
        ['extra-data']: {},
        other: {},
      };
    },

    /**
     * 定义如何从 HTML 解析节点
     * @returns HTML 解析规则配置
     */
    parseHTML() {
      return [
        {
          /** 匹配带有 data-custom-tag 属性的 span 标签 */
          tag: 'span[data-custom-tag]',
        },
      ];
    },

    /**
     * 定义如何将节点渲染为 HTML
     * @param param0 包含节点属性的对象
     * @returns HTML 渲染配置
     */
    renderHTML({ HTMLAttributes }) {
      return [
        'span',
        {
          ...HTMLAttributes,
          /** 标记为自定义节点 */
          'data-custom-tag': true,
          /** 应用自定义样式类 */
          class: HTMLAttributes.className,
        },
        /** 节点的文本内容 */
        HTMLAttributes.content,
      ];
    },

    /**
     * 定义节点的 React 渲染器
     * @returns React 组件渲染器
     */
    addNodeView() {
      return ReactNodeViewRenderer(component);
    },
  });
};
