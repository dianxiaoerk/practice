import { useEditor, useEditorState } from '@tiptap/react';
import { TextStyleKit } from '@tiptap/extension-text-style';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';

import { useCallback, useState, useMemo, useEffect, RefObject } from 'react';
import { Editor } from '@tiptap/core';
import { Plugin, PluginKey, TextSelection } from 'prosemirror-state';
import styles from './index.less';
import IndentExtension from './IndentExtension';
import { CustomButtonExtension } from './CustomButtonExtension';
import { EmailCodeProps } from '@/pages/email-code/components/EmailCode/index';
import { ParamConfigs } from '@/pages/email-code/components/EmailCode/MenuBar/type';

// 辅助函数：创建自定义属性配置
const createCustomAttribute = (attributeName: string, defaultValue: any = null) => ({
  default: defaultValue,
  parseHTML: (element: Element) => element.getAttribute(`data-${attributeName}`),
  renderHTML: (attributes: Record<string, any>) => {
    if (!attributes[attributeName] && attributes[attributeName] !== false) {
      return {};
    }
    return {
      [`data-${attributeName}`]: attributes[attributeName],
    };
  },
});

// 获取链接的key
export const generateNextKey = (data: ParamConfigs['links'] = [], prefix = '_.link.') => {
  const existingKeys = data?.map((item) => item?.key);
  if (existingKeys.length === 0) {
    return `${prefix}1`;
  }
  // 提取所有数字后缀并找到最大值
  const numbers = existingKeys
    .filter((key) => key.startsWith(prefix))
    .map((key) => {
      const match = key.match(/(\d+)$/);
      return match ? parseInt(match?.[1] || '0') : 0;
    });

  const maxNumber = Math.max(...numbers);
  return `${prefix}${maxNumber + 1}`;
};

const extensions = [
  TextStyleKit,
  StarterKit.configure({
    link: false, // 排除 StarterKit 中的 Link 扩展
    paragraph: {
      HTMLAttributes: {
        style: 'margin-bottom: 0; margin-top: 0; padding: 0;',
      },
    },
    heading: {
      HTMLAttributes: {
        style: 'margin-bottom: 0; margin-top: 0; padding: 0;',
      },
    },
    bulletList: {
      HTMLAttributes: {
        style: 'margin-bottom: 0; margin-top: 0; padding-left: 20px;',
      },
    },
    orderedList: {
      HTMLAttributes: {
        style: 'margin-bottom: 0; margin-top: 0; padding-left: 20px;',
      },
    },
    listItem: {
      HTMLAttributes: {
        style: 'margin-bottom: 0; margin-top: 0;',
      },
    },
    blockquote: {
      HTMLAttributes: {
        style: 'margin: 0; padding-left: 16px; border-left: 4px solid #ddd;',
      },
    },
    codeBlock: {
      HTMLAttributes: {
        style: 'margin: 0; padding: 12px; background-color: #f5f5f5; border-radius: 4px; font-family: monospace;',
      },
    },
  }),
  IndentExtension,
  TextAlign.configure({
    types: ['paragraph', 'heading'],
    defaultAlignment: 'left',
  }),
  Highlight.configure({
    multicolor: true,
    HTMLAttributes: {
      style: 'background-color: #ffff00; padding: 2px 0;',
    },
  }),
  Image.configure({
    inline: true,
    allowBase64: true,
    HTMLAttributes: {
      style: 'max-width: 100%; height: auto; display: inline-block; margin: 0; padding: 0;',
    },
  }).extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        width: {
          default: null,
          parseHTML: (element) => element.getAttribute('width'),
          renderHTML: (attributes) => {
            if (!attributes.width) {
              return {};
            }
            return { width: attributes.width };
          },
        },
        height: {
          default: null,
          parseHTML: (element) => element.getAttribute('height'),
          renderHTML: (attributes) => {
            if (!attributes.height) {
              return {};
            }
            return { height: attributes.height };
          },
        },
      };
    },
    renderHTML({ HTMLAttributes }) {
      const { width, height, ...otherAttrs } = HTMLAttributes;
      let style = 'max-width: 100%; height: auto; display: inline-block; margin: 0; padding: 0;';

      if (width) {
        style += ` width: ${width}px;`;
      }
      if (height) {
        style += ` height: ${height}px;`;
      }

      return ['img', { ...otherAttrs, style, width, height }];
    },
  }),
  Link.configure({
    openOnClick: false,
    autolink: true,
    defaultProtocol: 'https',
    HTMLAttributes: {
      style: 'color: #1890ff; text-decoration: underline; cursor: pointer;',
    },
  }).extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        key: createCustomAttribute('key'),
        type: createCustomAttribute('type'),
      };
    },

    addProseMirrorPlugins() {
      return [
        ...(this.parent?.() || []),
        // 添加链接点击处理插件
        new Plugin({
          key: new PluginKey('linkClickHandler'),
          props: {
            handleDOMEvents: {
              click: (view, event) => {
                const target = event.target as HTMLElement;

                if (target.tagName === 'A' && target.closest('.ProseMirror')) {
                  event.preventDefault();

                  // 从 DOM 元素的开始和结束位置计算范围
                  const startPos = view.posAtDOM(target, 0);
                  const endPos = view.posAtDOM(target, target.childNodes.length);

                  if (startPos >= 0 && endPos >= 0 && endPos > startPos) {
                    // 选中整个链接文本
                    view.dispatch(view.state.tr.setSelection(TextSelection.create(view.state.doc, startPos, endPos)));
                    return true;
                  }
                }
                return false;
              },
            },
          },
        }),
      ];
    },
  }),
  Table.configure({
    resizable: true,
    handleWidth: 5,
    cellMinWidth: 60,
    lastColumnResizable: true,
    allowTableNodeSelection: true,
    HTMLAttributes: {
      style: 'border-collapse: collapse; table-layout: fixed; margin: 16px 0; overflow: hidden; width: 100%; max-width: 100%;',
    },
  }),
  TableRow,
  TableHeader.configure({
    HTMLAttributes: {
      style:
        'border: 1px solid #d9d9d9; box-sizing: border-box; min-width: 1em; padding: 6px 8px; position: relative; vertical-align: top; background-color: #fafafa; font-weight: bold; text-align: left;',
    },
  }),
  TableCell.configure({
    HTMLAttributes: {
      style: 'border: 1px solid #d9d9d9; box-sizing: border-box; min-width: 1em; padding: 6px 8px; position: relative; vertical-align: top;',
    },
  }),
  CustomButtonExtension,
];

const defaultContent = `
<h2>
  欢迎使用邮件编辑器
</h2>
<p>
  这是一个专为邮件设计的富文本编辑器，支持各种格式化功能。所有样式都会自动转换为<strong>内联样式</strong>，确保在各种邮件客户端中正确显示。
</p>
<p>
  您可以使用以下功能：
</p>
<ul>
  <li>
    <strong>文本格式化</strong>：粗体、斜体、下划线、删除线
  </li>
  <li>
    <em>颜色和背景</em>：文字颜色、背景颜色
  </li>
  <li>
    列表和对齐：有序列表、无序列表、文本对齐
  </li>
</ul>
<p>
  还可以插入表格、图片和链接。所有内容都会生成适合邮件发送的HTML代码。
</p>
<blockquote>
  开始编辑您的邮件内容吧！🎉
</blockquote>
<span class="react-renderer node-customButton ProseMirror-selectednode" contenteditable="false"><span as="span" class="custom-button-node-view" data-node-view-wrapper="" style="white-space: normal;"><span data-type="custom-button" style="display: inline-block; width: 120px; height: 40px; background-color: rgb(24, 144, 255); color: rgb(255, 255, 255); border-radius: 4px; text-align: center; line-height: 40px; text-decoration: none; border: 2px solid rgb(24, 144, 255); cursor: pointer; font-size: 14px; font-weight: 500; user-select: none; box-sizing: border-box; -webkit-tap-highlight-color: transparent;">按钮</span></span></span>
`;

type UseGetEmailCodeEditorConfigsParams = Pick<EmailCodeProps, 'value' | 'onChange'>;

export const useGetEmailCodeEditorConfigs = ({ value: initialContent, onChange: onContentChange }: UseGetEmailCodeEditorConfigsParams) => {
  const editor = useEditor({
    extensions,
    content: initialContent || defaultContent,
    editable: true,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onContentChange?.(html);
    },
  });

  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive('bold') ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive('italic') ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isUnderline: ctx.editor.isActive('underline') ?? false,
        canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
        isStrike: ctx.editor.isActive('strike') ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isBulletList: ctx.editor.isActive('bulletList') ?? false,
        isOrderedList: ctx.editor.isActive('orderedList') ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
        fontFamily: ctx.editor.getAttributes('textStyle').fontFamily || '',
        // 添加链接相关状态 - 包括文本/图片链接和按钮链接
        isLink: (ctx.editor.isActive('link') || (ctx.editor.isActive('customButton') && ctx.editor.getAttributes('customButton')?.href)) ?? false,
        linkAttributes: ctx.editor.getAttributes('link'),
        hasSelection: !ctx.editor.state.selection.empty,
        // 添加图片选择状态
        isImageSelected: ctx.editor.isActive('image') ?? false,
        imageAttributes: ctx.editor.getAttributes('image'),
        // 添加表格相关状态
        isTable: ctx.editor.isActive('table') ?? false,
        canInsertTable: ctx.editor.can().insertTable() ?? false,
        // 添加按钮相关状态 - 改进检测逻辑
        isButtonSelected: (() => {
          const isDirectlyActive = ctx.editor.isActive('customButton');

          // 如果直接激活，返回true
          if (isDirectlyActive) return true;

          // 检查选择是否包含按钮节点
          const { $from, $to } = ctx.editor.state.selection;

          // 遍历选择范围内的所有节点
          let containsButton = false;
          ctx.editor.state.doc.nodesBetween($from.pos, $to.pos, (node) => {
            if (node.type.name === 'customButton') {
              containsButton = true;
              return false; // 停止遍历
            }
            return true; // 继续遍历
          });

          return containsButton;
        })(),
        isButtonCompletelySelected: (() => {
          const { $from, $to } = ctx.editor.state.selection;

          // 检查是否有选择范围
          if ($from.pos === $to.pos) {
            return false; // 没有选择范围
          }

          // 检查选择的内容是否完全是一个按钮节点
          const selectedNode = ctx.editor.state.doc.nodeAt($from.pos);
          return selectedNode?.type.name === 'customButton' && $from.pos + selectedNode.nodeSize === $to.pos;
        })(),
        buttonAttributes: ctx.editor.getAttributes('customButton'),
      };
    },
  });

  return {
    editor,
    editorState,
  };
};

export type EditorConfig = ReturnType<typeof useGetEmailCodeEditorConfigs>;

// 表格拖拽边界控制 Hook
export const useTableDragBounds = (editor: Editor | null, sourceMode: boolean, editorRef: RefObject<HTMLDivElement>) => {
  useEffect(() => {
    if (!editor || sourceMode) return;

    let isResizing = false;
    let editorBounds: DOMRect | null = null;

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target || !target.closest || !target.closest('.column-resize-handle')) {
        return;
      }

      const editorContainer = editorRef.current;
      if (!editorContainer) return;

      editorBounds = editorContainer.getBoundingClientRect();
      isResizing = true;

      // 添加全局样式来防止文本选择
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isResizing || !editorBounds) return;

      const minX = editorBounds.left + 80; // 左边界缓冲区
      const maxX = editorBounds.right - 80; // 右边界缓冲区

      // 如果鼠标超出边界，强制停止拖拽
      if (event.clientX < minX || event.clientX > maxX) {
        isResizing = false;
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        editorBounds = null;

        // 创建一个模拟的mouseup事件来结束拖拽
        const mouseupEvent = new MouseEvent('mouseup', {
          clientX: Math.max(minX, Math.min(maxX, event.clientX)),
          clientY: event.clientY,
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseupEvent);

        event.preventDefault();
        event.stopPropagation();
        return false;
      }
      // 正常情况下不需要返回值
      return;
    };

    const handleMouseUp = () => {
      if (isResizing) {
        isResizing = false;
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        editorBounds = null;
      }
    };

    // 使用捕获阶段来确保我们能够拦截事件
    document.addEventListener('mousedown', handleMouseDown, true);
    document.addEventListener('mousemove', handleMouseMove, true);
    document.addEventListener('mouseup', handleMouseUp, true);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown, true);
      document.removeEventListener('mousemove', handleMouseMove, true);
      document.removeEventListener('mouseup', handleMouseUp, true);
    };
  }, [editor, sourceMode, editorRef]);
};

export const useGetSourceModeConfigs = (editor: Editor | null, externalValue?: string, externalOnChange?: (value: string) => void) => {
  const [sourceMode, setSourceMode] = useState<boolean>(false);
  const [htmlContent, setHtmlContent] = useState('');

  // 处理 HTML 内容变化
  const handleHtmlChange = useCallback(
    (newHtml: string) => {
      setHtmlContent(newHtml);
      externalOnChange?.(newHtml);
    },
    [externalOnChange],
  );

  //切换源码模式;
  const toggleSourceMode = useCallback(() => {
    if (!editor) return;

    if (!sourceMode) {
      // 切换到源码模式，保存当前HTML内容
      const currentHtml = externalValue || editor.getHTML();
      setHtmlContent(currentHtml);
      setSourceMode(true);
    } else {
      // 切换到富文本模式，应用HTML内容到编辑器
      editor.commands.setContent(htmlContent);
      setSourceMode(false);
    }
  }, [editor, sourceMode, htmlContent, externalValue]);

  // HTML源码编辑器 - 使用useMemo缓存JSX元素
  const sourceEditor = useMemo(
    () => (
      <textarea
        className={styles.sourceEditor}
        value={htmlContent}
        onChange={(e) => handleHtmlChange(e.target.value)}
        rows={20}
        style={{ width: '100%', fontFamily: 'monospace', fontSize: '14px' }}
      />
    ),
    [htmlContent, handleHtmlChange],
  );

  return {
    sourceMode,
    toggleSourceMode,
    sourceEditor,
  };
};
