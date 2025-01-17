import { useEditor, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from '../customNode';
import { createParamItemWithClick } from '../customNode/ParamItem';
import {
  decodeExtraData,
  encodeExtraData,
  getNodeChangeData,
  getValueConversion,
  transformContentToHtml,
  transformHtmlToContent,
  _nameKey,
  CUSTOM_NODE_TYPES,
  UpdateMode,
} from '../utils';
import Placeholder from '@tiptap/extension-placeholder';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { useCallback, useRef } from 'react';
import _ from 'lodash';
import { Node as ProseMirrorNode } from 'prosemirror-model';
import type { CustomNode, InsertParamsOptions, RichTextInputProps } from '../types';

/** 更新extraData的参数 */
type UpdateExtraDataMode = {
  mode: UpdateMode;
  keys: string[];
  datas?: Record<string, any>;
};

/** 富文本变化回调参数 */
export type RichTextChangeOptions = {
  html?: string;
} & Partial<InsertParamsOptions>;

/**
 * 从编辑器内容中获取所有自定义节点
 */
const getCustomNodesFromEditor = (editor: Editor) => {
  const customNodes: CustomNode[] = [];
  const doc = editor.state.doc;

  doc.descendants((node: ProseMirrorNode) => {
    if (node.type.name === CUSTOM_NODE_TYPES.PARAM_ITEM) {
      customNodes.push(node.attrs as CustomNode);
    }
  });

  return customNodes;
};

/**
 * 比较两个自定义节点列表，找出被删除的节点
 */
const findRemovedNodes = (prevNodes: CustomNode[], currentNodes: CustomNode[]) => {
  return prevNodes.filter((prevNode) => !currentNodes.some((currentNode) => currentNode._key === prevNode._key));
};

/**
 * 富文本编辑器配置 Hook
 */
export const useEditorConfig = ({
  onChange,
  value,
  extraDataName = ['content', 'extraData'],
  onRichTextChange,
  onParamClick,
  readonly,
  autofocus,
  placeholder,
}: RichTextInputProps) => {
  const form = useFormInstance();
  const currentExtraData = form.getFieldValue(extraDataName) || {};
  const cacheNodesRef = useRef<CustomNode[]>([]);

  // 创建参数节点
  const PARAM_ITEM = createCustomRichNode({
    name: CUSTOM_NODE_TYPES.PARAM_ITEM,
    component: createParamItemWithClick((data) => {
      const { editor, getPos } = data;
      const pos = typeof getPos === 'function' ? getPos() : null;

      !readonly &&
        onParamClick?.({
          ...data,
          updateAttributes: (attrs) => {
            data.updateAttributes({
              ...attrs,
              _extra: encodeExtraData(attrs?._extra),
            });
            updateExtraData({
              mode: UpdateMode.ADD,
              keys: [getValueConversion(data._key)],
              datas: [attrs?._extra],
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
    extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: placeholder ?? '请输入内容' })],
    editorProps: {
      handleDOMEvents: {
        //复制的时候去除自定义节点 只支持复制文本（如果复制中包含自定义节点会影响存储的自定义属性 他们的_key是在插入的时候生成的唯一key）
        copy: (view, event) => {
          // 获取选中的内容
          const { from, to } = view.state.selection;
          const selectedText = view.state.doc.textBetween(from, to);
          // 将纯文本放入剪贴板
          event.clipboardData?.setData('text/plain', selectedText);
          event.preventDefault();
          return true;
        },
      },
    },
    content: value ? transformContentToHtml(value, currentExtraData) : '',
    editable: !readonly,
    autofocus,
    onCreate: ({ editor }) => {
      const initialNodes = getCustomNodesFromEditor(editor);
      cacheNodesRef.current = initialNodes;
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
    if (currentNodesLength === cacheNodesLength) {
      // 检查节点内容是否有变化
      const hasNodeChanged = currentNodes.some((currentNode, index) => {
        const cacheNode = cacheNodes[index];

        return cacheNode && currentNode._key === cacheNode._key && (currentNode._extra !== cacheNode._extra || currentNode._name !== cacheNode._name);
      });

      if (hasNodeChanged) {
        const { keys, datas } = getNodeChangeData(currentNodes);
        updateExtraData({
          mode: UpdateMode.ADD,
          keys,
          datas,
        });
      }
      cacheNodesRef.current = currentNodes;
      return;
    }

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
    const { _name = '', _key = '', _extra = {} } = options;
    const showName = _name || _extra?.[_nameKey];
    const trimmedName = showName?.trim();
    const trimmedValue = _key?.trim();

    if (!editor) {
      console.error('[RichTextInput] 编辑器未初始化');
      return;
    }
    if (!trimmedName || !trimmedValue) {
      console.error('[RichTextInput] 参数错误: name 和 value 不能为空', { _name, _key });
      return;
    }

    try {
      editor
        .chain()
        .focus()
        .insertContent({
          type: CUSTOM_NODE_TYPES.PARAM_ITEM,
          attrs: {
            _key: getValueConversion(_key!),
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
