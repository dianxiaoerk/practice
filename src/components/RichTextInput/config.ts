import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from './customNode';
import { createParamItemWithClick, ParamClickData } from './customNode/ParamItem';
import { decodeExtraData, transformContentToHtml, transformHtmlToContent } from './utils';
import Placeholder from '@tiptap/extension-placeholder';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { NamePath } from 'antd/es/form/interface';
import { useCallback, useEffect, useRef } from 'react';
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
  keys: string[];
  datas?: string[];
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

type CustomNode = {
  key: string;
  content: string;
  name: string;
  extraData: string;
};

/**
 * 从编辑器内容中获取所有自定义节点
 */
const getCustomNodesFromEditor = (editor: any) => {
  const customNodes: CustomNode[] = [];
  const doc = editor.state.doc;

  doc.descendants((node: any) => {
    if (node.type.name === CUSTOM_NODE_TYPES.PARAM_ITEM) {
      const content = node.attrs.content;
      const key = content.replace(/\{\{(.*?)\}\}/g, '$1');
      customNodes.push({
        key,
        content,
        name: node.attrs.name,
        extraData: node.attrs['extra-data'],
      });
    }
  });

  return customNodes;
};

/**
 * 比较两个自定义节点列表，找出被删除的节点
 */
const findRemovedNodes = (prevNodes: CustomNode[], currentNodes: CustomNode[]) => {
  return prevNodes.filter((prevNode) => !currentNodes.some((currentNode) => currentNode.key === prevNode.key));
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
  const currentExtraData = form.getFieldValue(extraDataName) || {};
  const customNodesRef = useRef<CustomNode[]>([]);

  // 创建参数节点
  const PARAM_ITEM = createCustomRichNode({
    name: CUSTOM_NODE_TYPES.PARAM_ITEM,
    component: createParamItemWithClick((data) => {
      const { editor, getPos } = data;
      const pos = typeof getPos === 'function' ? getPos() : null;

      onParamClick?.({
        ...data,
        updateAttributes: (attrs) => {
          data.updateAttributes(attrs);
          if (pos !== null && editor) {
            const node = editor.state.doc.nodeAt(pos);
            if (node) {
              editor.commands.setTextSelection(pos + node.nodeSize);
              editor.commands.focus();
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
    content: value ? transformContentToHtml(value, currentExtraData, CUSTOM_NODE_TYPES.PARAM_ITEM) : '',
    editorProps: {
      handleKeyDown: (_, event) => {
        if (event.key === 'Backspace') {
          // 直接触发编辑器的 update 事件
          editor?.emit('update', {
            editor,
            transaction: editor?.state.tr,
          });
        }
        return false;
      },
    },
    onUpdate: ({ editor }) => {
      try {
        const html = editor.getHTML();
        const text = transformHtmlToContent(html);

        // 获取当前编辑器中的所有自定义节点
        const currentNodes = getCustomNodesFromEditor(editor);

        // 找出被删除的节点
        const removedNodes = findRemovedNodes(customNodesRef.current, currentNodes);

        // 如果有节点被删除，更新 extraData
        if (removedNodes.length > 0) {
          updateExtraData({
            mode: UpdateMode.DEL,
            keys: removedNodes.map((node) => node.key),
            datas: removedNodes.map((node) => node.extraData),
          });
        }

        // 更新 ref 中存储的节点列表
        customNodesRef.current = currentNodes;

        // 更新 paramsDescription
        updateParamsDescription(editor);

        onChange?.(text);
        onRichTextChange?.({
          html,
        });
      } catch (error) {
        console.error('[RichTextInput] 内容更新失败:', error);
      }
    },
  });

  // 更新 extraData 的函数
  const updateParamsDescription = useCallback(
    (currentEditor: any) => {
      const currentNodes = getCustomNodesFromEditor(currentEditor);
      const latestExtraData = form.getFieldValue(extraDataName) || {};

      // 构建新的 extraData，保留原有的值
      const newExtraData = { ...latestExtraData };
      currentNodes.forEach((node) => {
        newExtraData[node.key] = decodeExtraData(node.extraData as string);
      });

      // 设置新的 extraData
      form.setFields([
        {
          name: extraDataName,
          value: newExtraData,
        },
      ]);

      // 更新 ref 中存储的节点列表
      customNodesRef.current = currentNodes;
    },
    [form, extraDataName],
  );

  //设置extraData的值
  const updateExtraData = useCallback(
    ({ mode, keys, datas: data = [] }: UpdateExtraDataMode) => {
      // 从 form 中直接获取最新值
      const latestExtraData = form.getFieldValue(extraDataName) || {};

      let finalData = { ...latestExtraData } as Record<string, any>;

      switch (mode) {
        case UpdateMode.ADD:
          // 批量添加
          finalData = {
            ...finalData,
            ...data[0],
          };
          break;
        default:
          // 批量删除
          finalData = _.omit(finalData, keys);
          break;
      }

      form.setFields([
        {
          name: extraDataName,
          value: finalData,
        },
      ]);
    },
    [form, extraDataName],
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
    updateExtraData({ mode: UpdateMode.ADD, keys: [trimmedValue], datas: [extraData!] });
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
        updateExtraData({
          mode: UpdateMode.DEL,
          keys: [key],
          datas: [data],
        });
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
  }, [editor, onRichTextChange, form]);

  // 监听撤销/重做事件
  useEffect(() => {
    if (editor) {
      const handleHistoryChange = () => {
        // 在撤销/重做后更新 paramsDescription
        updateParamsDescription(editor);
      };

      editor.on('transaction', handleHistoryChange);

      return () => {
        editor.off('transaction', handleHistoryChange);
      };
    }
  }, [editor, updateParamsDescription]);

  return {
    editor,
    insertParams,
    updateExtraData,
  };
};
