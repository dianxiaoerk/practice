import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from './customNode';
import { createParamItemWithClick, ParamClickData } from './customNode/ParamItem';
import { transformContentToHtml, transformHtmlToContent } from './utils';
import Placeholder from '@tiptap/extension-placeholder';

/** 自定义节点类型 */
export const CUSTOM_NODE_TYPES = {
  PARAM_ITEM: 'PARAM_ITEM',
} as const;

/** 插入参数的选项 */
export type InsertParamsOptions = {
  /** 参数显示名称 */
  name?: string;
  /** 参数值 */
  value?: string;
  /** 额外数据 */
  extraData?: Record<string, any>;
  /** html结构 */
  html?: string;
};

/** 编辑器配置 Props */
export type UseEditorConfigProps = {
  /** 内容变化回调 */
  onChange?: (value: string) => void;
  /** 初始内容 */
  value?: string;
  /** 额外数据 */
  extraData?: Record<string, any>;
  /** 富文本变化回调 */
  onRichTextChange?: (options: InsertParamsOptions) => void;
  /** 参数点击回调 */
  onParamClick?: (data: ParamClickData) => void;
};

/**
 * 富文本编辑器配置 Hook
 * @param props 编辑器配置
 * @returns 编辑器实例和插入参数方法
 */
export const useEditorConfig = ({ onChange, value, extraData = {}, onRichTextChange, onParamClick }: UseEditorConfigProps) => {
  // 创建参数节点
  const PARAM_ITEM = createCustomRichNode({
    name: CUSTOM_NODE_TYPES.PARAM_ITEM,
    component: createParamItemWithClick((data) => {
      const { editor, getPos } = data;
      const pos = typeof getPos === 'function' ? getPos() : null;

      onParamClick?.({
        ...data,
        updateAttributes: (attrs) => {
          // 先更新属性
          data.updateAttributes(attrs);

          // 统一处理光标位置
          if (pos !== null && editor) {
            const node = editor.state.doc.nodeAt(pos);
            if (node) {
              setTimeout(() => {
                editor.commands.setTextSelection(pos + node.nodeSize);
                editor.commands.focus();
              }, 0);
            }
          }
        },
      });
    }),
  });

  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: value ? transformContentToHtml(value, extraData, CUSTOM_NODE_TYPES.PARAM_ITEM) : '',
    onUpdate: ({ editor }) => {
      try {
        const html = editor.getHTML();
        const text = transformHtmlToContent(html);
        onChange?.(text);
        onRichTextChange?.({ html });
      } catch (error) {
        console.error('编辑器内容更新失败:', error);
      }
    },
  });

  const insertParams = (options: InsertParamsOptions) => {
    const { name, value, extraData } = options;
    const trimmedName = name?.trim();
    const trimmedValue = value?.trim();

    // 参数校验
    if (!editor) {
      console.error('编辑器未初始化');
      return;
    }
    if (!trimmedName || !trimmedValue) {
      console.error('insertParams 缺少必要参数: name 和 value 不能为空');
      return;
    }

    try {
      editor
        .chain()
        .focus()
        .insertContent({
          type: CUSTOM_NODE_TYPES.PARAM_ITEM,
          attrs: {
            content: trimmedValue,
            name: trimmedName,
            ['extra-data']: extraData ?? {},
          },
        })
        .run();

      const html = editor.getHTML();
      const text = transformHtmlToContent(html);
      onChange?.(text);
      onRichTextChange?.({
        name: trimmedName,
        value: trimmedValue,
        extraData,
        html,
      });
    } catch (error) {
      console.error('插入参数失败:', error);
    }
  };

  return {
    editor,
    insertParams,
  };
};
