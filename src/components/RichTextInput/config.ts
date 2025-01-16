import { useEditor, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from './customNode';
import { createParamItemWithClick, ParamClickData } from './customNode/ParamItem';
import { decodeExtraData, encodeExtraData, getNodeChangeData, getValueConversion, transformContentToHtml, transformHtmlToContent } from './utils';
import Placeholder from '@tiptap/extension-placeholder';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { NamePath } from 'antd/es/form/interface';
import { useCallback, useRef } from 'react';
import _ from 'lodash';

//默认展示的参数名称值 - 存于额外参数里面 - 用于编辑回显数据 必须要有
export const _nameKey = '_nameKey';

//包裹的格式 {{}}
export const _regex = /{{([^}]+)}}/g;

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
  _name?: string;
  /** 参数值 */
  value?: string;
  /** 额外数据 */
  _extra?: Record<string, any>;
  /** html结构 */
  html?: string;
  /** 方式 */
  mode?: UpdateMode;
};

/** 更新extraData的参数 */
type UpdateExtraDataMode = {
  mode: UpdateMode;
  keys: string[];
  datas?: Record<string, any>;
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

export type CustomNode = {
  key: string;
  content: string;
  name: string;
  _extra: string;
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
        _extra: node.attrs._extra,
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
  const cacheNodesRef = useRef<CustomNode[]>([]);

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
          updateExtraData({
            mode: UpdateMode.ADD,
            keys: [getValueConversion(data.content)],
            datas: [
              {
                ...attrs?._extra,
                [_nameKey]: attrs._name,
              },
            ],
          });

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
  });

  const editor = useEditor({
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: '请输入内容' })],
    content: value ? transformContentToHtml(value, currentExtraData) : '',
    // editorProps: {
    //   // handleKeyDown: (_, event) => {
    //   //   if (event.key === 'Backspace') {
    //   //     setTimeout(() => {
    //   //       // 直接触发编辑器的 update 事件
    //   //       editor?.emit('update', {
    //   //         editor,
    //   //         transaction: editor?.state.tr,
    //   //       });
    //   //     }, 0);
    //   //   }
    //   //   return false;
    //   // },
    // },
    onCreate: ({ editor }) => {
      const initialNodes = getCustomNodesFromEditor(editor);
      cacheNodesRef.current = initialNodes;
      // console.log('编辑器初始化完成，初始节点：', initialNodes);
    },
    onUpdate: ({ editor }) => {
      try {
        const html = editor.getHTML();
        const text = transformHtmlToContent(html);
        updateNodesChange(editor);
        onChange?.(text);
        onRichTextChange?.({ html });
      } catch (error) {
        console.error('[RichTextInput] 内容更新失败:', error);
      }
    },
  });

  const updateNodesChange = (editor: Editor) => {
    const currentNodes = getCustomNodesFromEditor(editor);
    const cacheNodes = cacheNodesRef.current;
    const currentNodesLength = currentNodes.length;
    const cacheNodesLength = cacheNodes.length;
    //更新或删除普通内容 无需操作
    if (currentNodesLength === cacheNodesLength) return;
    //新增或删除撤销
    if (currentNodesLength > cacheNodesLength) {
      const { keys, datas } = getNodeChangeData(currentNodes);

      updateExtraData({
        mode: UpdateMode.ADD,
        keys,
        datas,
      });
    }
    if (currentNodesLength < cacheNodesLength) {
      //删除操作
      const removedNodes = findRemovedNodes(cacheNodes, currentNodes);
      const { keys, datas } = getNodeChangeData(removedNodes);
      updateExtraData({
        mode: UpdateMode.DEL,
        keys,
        datas,
      });
    }
    // console.log('updateNodesChange 触发');
    cacheNodesRef.current = currentNodes;
  };

  //设置extraData的值
  const updateExtraData = useCallback(
    ({ mode, keys, datas = [] }: UpdateExtraDataMode) => {
      // 从 form 中直接获取最新值
      const latestExtraData = form.getFieldValue(extraDataName) || {};
      let finalData = { ...latestExtraData } as Record<string, any>;
      switch (mode) {
        case UpdateMode.ADD:
          const newData = Object.assign(
            {},
            ...keys.map((key, index) => ({ [key]: _.isString(datas[index]) ? decodeExtraData(datas[index]) : datas[index] })),
          );
          // 批量添加
          finalData = {
            ...finalData,
            ...newData,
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
    const { _name, value, _extra } = options;
    const trimmedName = _name?.trim();
    const trimmedValue = value?.trim();

    if (!editor) {
      console.error('[RichTextInput] 编辑器未初始化');
      return;
    }
    if (!trimmedName || !trimmedValue) {
      console.error('[RichTextInput] 参数错误: name 和 value 不能为空', { _name, value });
      return;
    }

    try {
      editor
        .chain()
        .focus()
        .insertContent({
          type: CUSTOM_NODE_TYPES.PARAM_ITEM,
          attrs: {
            content: getValueConversion(value!),
            _name: trimmedName,
            _extra: encodeExtraData({
              ..._extra,
              [_nameKey]: trimmedName,
            }),
          },
        })
        .run();

      // 手动触发 onUpdate
      editor.commands.focus();
    } catch (error) {
      console.error('[RichTextInput] 插入参数失败:', error);
    }
  };

  return {
    editor,
    insertParams,
    updateExtraData,
  };
};
