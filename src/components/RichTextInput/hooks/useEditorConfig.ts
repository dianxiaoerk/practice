import { useEditor, Editor, EditorOptions } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { createCustomRichNode } from '../customNode';
import { createParamItemWithClick } from '../customNode/ParamItem';
import {
  decodeExtraData,
  encodeExtraData,
  transformContentToHtml,
  transformHtmlToContent,
  _nameKey,
  CUSTOM_NODE_TYPES,
  UpdateMode,
  withErrorHandling,
  getChangedNodesData,
  getAddedNodesData,
  getRemovedNodesData,
} from '../utils';
import Placeholder from '@tiptap/extension-placeholder';
import useFormInstance from 'antd/es/form/hooks/useFormInstance';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import _ from 'lodash';
import { Node as ProseMirrorNode } from 'prosemirror-model';
import type { CustomNode, InsertParamsOptions, RichTextInputProps } from '../types';

/** 更新extraData的参数 */
type UpdateExtraDataMode = {
  mode: UpdateMode;
  keys: string[];
  datas?: string[];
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
    if (node.type.name === 'PARAM_ITEM') {
      customNodes.push(node.attrs as CustomNode);
    }
  });

  return customNodes;
};

/**
 * 比较两个自定义节点列表，找出被删除的节点
 */
const findRemovedNodes = (prevNodes: CustomNode[], currentNodes: CustomNode[]) => {
  const currentNodesMap = new Map(currentNodes.map((node) => [node._key, node]));
  return prevNodes.filter((prevNode) => !currentNodesMap.has(prevNode._key));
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
  const PARAM_ITEM = useMemo(
    () =>
      createCustomRichNode({
        name: 'PARAM_ITEM',
        component: createParamItemWithClick((data) => {
          const { editor, getPos } = data;
          const pos = typeof getPos === 'function' ? getPos() : null;

          !readonly &&
            onParamClick?.({
              ...data,
              updateAttributes: (attrs) => {
                const _extra = encodeExtraData(attrs?._extra);
                data.updateAttributes({
                  ...attrs,
                  _extra,
                });
                updateExtraData({
                  mode: UpdateMode.ADD,
                  keys: [data._key],
                  datas: [_extra],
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
      }),
    [readonly, onParamClick],
  );

  // 编辑器配置
  const editorConfig = useMemo<Partial<EditorOptions>>(
    () => ({
      extensions: [StarterKit, PARAM_ITEM, Placeholder.configure({ placeholder: placeholder ?? '请输入内容' })],
      editorProps: {
        handleDOMEvents: {
          copy: (view, event) => {
            const { from, to } = view.state.selection;
            const selectedText = view.state.doc.textBetween(from, to, ' ');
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
      onUpdate: _.debounce(
        withErrorHandling(({ editor }) => {
          const html = editor.getHTML();
          const text = transformHtmlToContent(html);
          updateNodesChange(editor);
          onChange?.(text);
          onRichTextChange?.({ html });
        }, '[RichTextInput] 内容更新失败'),
        200,
      ),
    }),
    [value, currentExtraData, readonly, autofocus, placeholder, PARAM_ITEM, onChange, onRichTextChange],
  );

  const editor = useEditor(editorConfig);

  // 更新节点变化
  const updateNodesChange = useCallback((editor: Editor) => {
    const currentNodes = getCustomNodesFromEditor(editor);
    const cacheNodes = cacheNodesRef.current;
    const currentNodesLength = currentNodes.length;
    const cacheNodesLength = cacheNodes.length;

    // 使用 Map 优化查找效率
    const cacheNodesMap = new Map(cacheNodes.map((node) => [node._key, node]));

    //更新或删除普通内容 无需操作
    if (currentNodesLength === cacheNodesLength) {
      const hasNodeChanged = currentNodes.some((currentNode) => {
        const cacheNode = cacheNodesMap.get(currentNode._key);
        return cacheNode && currentNode._extra !== cacheNode._extra;
      });

      if (hasNodeChanged) {
        const { keys, datas } = getChangedNodesData(currentNodes, cacheNodes);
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
      const { keys, datas } = getAddedNodesData(currentNodes, cacheNodes);
      updateExtraData({
        mode: UpdateMode.ADD,
        keys,
        datas,
      });
    }
    if (currentNodesLength < cacheNodesLength) {
      //删除操作
      const removedNodes = findRemovedNodes(cacheNodes, currentNodes);
      const { keys, datas } = getRemovedNodesData(removedNodes);
      updateExtraData({
        mode: UpdateMode.DEL,
        keys,
        datas,
      });
    }
    cacheNodesRef.current = currentNodes;
  }, []);

  //设置extraData的值
  const updateExtraData = useCallback(
    withErrorHandling(({ mode, keys, datas = [] }: UpdateExtraDataMode) => {
      if (!Array.isArray(keys) || keys.length === 0) {
        console.warn('[RichTextInput] updateExtraData: 无效的 keys', { keys });
        return;
      }

      if (mode === UpdateMode.ADD && (!Array.isArray(datas) || datas.length !== keys.length)) {
        console.warn('[RichTextInput] updateExtraData: keys 和 datas 长度不匹配', { keys, datas });
        return;
      }

      const currentValue = form.getFieldValue(extraDataName) || {};
      let finalData = { ...currentValue };

      if (mode === UpdateMode.ADD) {
        const newData = keys.reduce(
          withErrorHandling((acc, key, index) => {
            acc[key] = decodeExtraData(datas[index] || '');
            return acc;
          }, '[RichTextInput] 解码数据失败'),
          {} as Record<string, any>,
        );

        finalData = { ...finalData, ...newData };
      } else {
        finalData = _.omit(finalData, keys);
      }

      form.setFieldValue(extraDataName, finalData);
    }, '[RichTextInput] updateExtraData 失败'),
    [form, extraDataName],
  );

  const insertParams = useCallback(
    withErrorHandling((options: InsertParamsOptions) => {
      const { _key = '', _extra } = options;
      if (!editor || !_key) {
        console.error('[RichTextInput] 参数错误:', { editor: !!editor, _key });
        return;
      }
      const showName = _extra?.[_nameKey] || _key;
      const encodedExtra = encodeExtraData({
        ..._extra,
        [_nameKey]: showName,
      });
      editor
        .chain()
        .focus()
        .insertContent({
          type: CUSTOM_NODE_TYPES.PARAM_ITEM,
          attrs: { _key, _extra: encodedExtra },
        })
        .run();

      editor.commands.focus();
    }, '[RichTextInput] 插入参数失败'),
    [editor],
  );

  // 监听 value 变化，更新编辑器内容
  useEffect(() => {
    if (editor && value !== undefined) {
      const content = transformContentToHtml(value, currentExtraData);
      if (content !== editor.getHTML()) {
        editor.commands.setContent(content);
      }
    }
  }, [editor, value, currentExtraData]);

  return {
    editor,
    insertParams,
    updateExtraData,
  };
};
