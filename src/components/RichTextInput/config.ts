import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from './customNode';
import { createParamItemWithClick, ParamClickData } from './customNode/ParamItem';
import { transformContentToHtml, transformHtmlToContent } from './utils';
import Placeholder from '@tiptap/extension-placeholder';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { NamePath } from 'antd/es/form/interface';
import { useCallback, useEffect } from 'react';
import _ from 'lodash';

/** 自定义节点类型 */
export const CUSTOM_NODE_TYPES = {
  PARAM_ITEM: 'PARAM_ITEM',
} as const;

export enum UpdateMode {
  /** 添加 */
  ADD = 'ADD',
  /** 删除 */
  DEL = 'DELETE',
}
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
  /** 方式 */
  mode?: UpdateMode;
};

/** 更新extraData的参数 */
type UpdateExtraDataMode = {
  mode: UpdateMode;
  key: string;
  data?: Record<string, any>;
};

/** 编辑器配置 Props */
export type UseEditorConfigProps = {
  /** 内容变化回调 */
  onChange?: (value: string) => void;
  /** 初始内容 */
  value?: string;
  /** 富文本变化回调 */
  onRichTextChange?: (options: InsertParamsOptions) => void;
  /** 参数点击回调 */
  onParamClick?: (data: ParamClickData) => void;
  /** 额外参数存的地址 */
  extraDataName?: NamePath[];
};

/**
 * 富文本编辑器配置 Hook
 * @param props 编辑器配置
 * @returns 编辑器实例和插入参数方法
 */
export const useEditorConfig = ({
  onChange,
  value,
  extraDataName = ['content', 'extraData'],
  onRichTextChange,
  onParamClick,
}: UseEditorConfigProps) => {
  const form = useFormInstance();
  const extraData = form.getFieldValue(extraDataName) || {};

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
    onBeforeDelete: ({ editor, node }) => {
      // 在节点被删除前触发
      const customEvent = new CustomEvent('paramDeleted', {
        detail: {
          content: node.attrs.content,
          name: node.attrs.name,
          extraData: node.attrs['extra-data'],
        },
      });
      editor.view.dom.dispatchEvent(customEvent);
      return true; // 允许删除继续进行
    },
  });

  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: value ? transformContentToHtml(value, extraData, CUSTOM_NODE_TYPES.PARAM_ITEM) : '',
    onUpdate: ({ editor }) => {
      try {
        // 获取当前内容
        const html = editor.getHTML();
        const text = transformHtmlToContent(html);

        // 无论是删除节点还是普通输入，都执行相同的更新逻辑
        onChange?.(text);
        onRichTextChange?.({
          html,
        });
      } catch (error) {
        console.error('[RichTextInput] 内容更新失败:', error);
      }
    },
  });

  //设置extraData的值
  const updateExtraData = useCallback(
    ({ mode, key, data = {} }: UpdateExtraDataMode) => {
      if (_.isEmpty(data)) return;
      let finalData = {} as UpdateExtraDataMode['data'];
      switch (mode) {
        case UpdateMode.ADD:
          finalData = {
            ...extraData,
            ...data,
          };
          break;
        default:
          finalData = _.omit(extraData, key);
          break;
      }

      form.setFields([
        {
          name: extraDataName,
          value: finalData,
        },
      ]);
    },
    [form, extraData, extraDataName],
  );

  const insertParams = (options: InsertParamsOptions) => {
    const { name, value, extraData } = options;
    const trimmedName = name?.trim();
    const trimmedValue = value?.trim();

    if (!editor) {
      console.error('[RichTextInput] 编辑器未初始化');
      return;
    }
    if (!trimmedName || !trimmedValue) {
      console.error('[RichTextInput] 参数错误: name 和 value 不能为空', { name, value });
      return;
    }
    updateExtraData({ mode: UpdateMode.ADD, key: trimmedValue, data: extraData });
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

      // 手动触发 onUpdate
      editor.commands.focus();
    } catch (error) {
      console.error('[RichTextInput] 插入参数失败:', error);
    }
  };

  useEffect(() => {
    if (editor) {
      const handleParamDelete = (event: CustomEvent) => {
        const { content, extraData: data } = event.detail;
        const key = content.replace(/\{\{(.*?)\}\}/g, '$1');

        // 这里处理参数被删除的逻辑
        updateExtraData({ mode: UpdateMode.DEL, key, data });
        onRichTextChange?.({
          html: editor.getHTML(),
          mode: UpdateMode.DEL,
          name: key,
          value,
        });
      };

      const editorElement = editor.view.dom;
      editorElement.addEventListener('paramDeleted', handleParamDelete as EventListener);

      return () => {
        editorElement.removeEventListener('paramDeleted', handleParamDelete as EventListener);
      };
    }
  }, [editor, onRichTextChange, extraData, form]);

  return {
    editor,
    insertParams,
    updateExtraData,
  };
};
