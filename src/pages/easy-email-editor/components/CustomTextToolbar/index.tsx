import React, { useState, useEffect, useCallback } from 'react';
import { Button, Tooltip, ColorPicker, Select, Divider } from '@antd';
import {
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  StrikethroughOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
  LinkOutlined,
  OrderedListOutlined,
  UnorderedListOutlined,
  FontColorsOutlined,
  BgColorsOutlined,
} from '@ant-design/icons';
import { getShadowRoot } from 'easy-email-editor';
import './index.less';

interface TextSelection {
  range: Range | null;
  text: string;
  rect: DOMRect | null;
}

export const CustomTextToolbar: React.FC = () => {
  const [selection, setSelection] = useState<TextSelection>({
    range: null,
    text: '',
    rect: null,
  });
  const [visible, setVisible] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState({ top: 0, left: 0 });

  // 检测文本选择
  const handleSelectionChange = useCallback(() => {
    // 延迟检查，确保选择已经完成
    setTimeout(() => {
      try {
        // 使用 getShadowRoot 获取编辑器内的选择
        const shadowRoot = getShadowRoot();
        const sel = (shadowRoot as any).getSelection?.() || window.getSelection();

        if (!sel || sel.rangeCount === 0) {
          setVisible(false);
          return;
        }

        const range = sel.getRangeAt(0);
        const text = sel.toString().trim();

        // 检查是否在编辑器内选择了文本
        let editableElement = null;
        let node = range.commonAncestorContainer;

        // 向上查找可编辑元素
        while (node && node !== shadowRoot && node !== document) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const element = node as Element;
            if (element.getAttribute('contenteditable') === 'true') {
              editableElement = element;
              break;
            }
          }
          node = node.parentNode;
        }

        if (text && text.length > 0 && editableElement) {
          const rect = range.getBoundingClientRect();

          setSelection({
            range: range.cloneRange(),
            text,
            rect,
          });

          // 计算工具栏位置，考虑页面滚动
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

          setToolbarPosition({
            top: rect.top + scrollTop - 60, // 在选择文本上方，考虑滚动
            left: Math.max(10, rect.left + scrollLeft + rect.width / 2 - 200), // 居中，考虑滚动
          });

          setVisible(true);
        } else {
          setVisible(false);
        }
      } catch (error) {
        console.error('Error in selection change:', error);
        setVisible(false);
      }
    }, 50);
  }, []);

  // 恢复选择
  const restoreSelection = useCallback(() => {
    if (selection.range) {
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(selection.range);
    }
  }, [selection.range]);

  // 执行格式化命令
  const execCommand = useCallback(
    (command: string, value?: string) => {
      restoreSelection();
      document.execCommand(command, false, value);

      // 更新选择状态
      setTimeout(() => {
        handleSelectionChange();
      }, 10);
    },
    [restoreSelection, handleSelectionChange],
  );

  // 监听选择变化
  useEffect(() => {
    const addEventListeners = () => {
      try {
        // 主文档监听
        document.addEventListener('selectionchange', handleSelectionChange);
        document.addEventListener('mouseup', handleSelectionChange);

        // 获取 Shadow DOM 并添加监听器
        const shadowRoot = getShadowRoot();
        if (shadowRoot) {
          shadowRoot.addEventListener('selectionchange', handleSelectionChange);
          shadowRoot.addEventListener('mouseup', handleSelectionChange);
          shadowRoot.addEventListener('click', handleSelectionChange);
        }
      } catch (error) {
        console.error('Error adding event listeners:', error);
      }
    };

    const removeEventListeners = () => {
      try {
        document.removeEventListener('selectionchange', handleSelectionChange);
        document.removeEventListener('mouseup', handleSelectionChange);

        const shadowRoot = getShadowRoot();
        if (shadowRoot) {
          shadowRoot.removeEventListener('selectionchange', handleSelectionChange);
          shadowRoot.removeEventListener('mouseup', handleSelectionChange);
          shadowRoot.removeEventListener('click', handleSelectionChange);
        }
      } catch (error) {
        console.error('Error removing event listeners:', error);
      }
    };

    // 延迟添加监听器，确保编辑器已加载
    const timer = setTimeout(addEventListeners, 1000);

    return () => {
      clearTimeout(timer);
      removeEventListeners();
    };
  }, [handleSelectionChange]);

  // 字体大小选项
  const fontSizes = [
    { value: '12px', label: '12px' },
    { value: '14px', label: '14px' },
    { value: '16px', label: '16px' },
    { value: '18px', label: '18px' },
    { value: '20px', label: '20px' },
    { value: '24px', label: '24px' },
    { value: '28px', label: '28px' },
    { value: '32px', label: '32px' },
  ];

  // 调试：总是显示工具栏以测试
  const debugMode = false;

  if (!visible && !debugMode) return null;

  return (
    <div
      className="custom-text-toolbar"
      style={{
        position: 'absolute',
        top: toolbarPosition.top,
        left: toolbarPosition.left,
        zIndex: 1000,
      }}
    >
      <div className="toolbar-content">
        {/* 基础格式 */}
        <Tooltip title="粗体">
          <Button size="small" type="text" icon={<BoldOutlined />} onClick={() => execCommand('bold')} />
        </Tooltip>

        <Tooltip title="斜体">
          <Button size="small" type="text" icon={<ItalicOutlined />} onClick={() => execCommand('italic')} />
        </Tooltip>

        <Tooltip title="下划线">
          <Button size="small" type="text" icon={<UnderlineOutlined />} onClick={() => execCommand('underline')} />
        </Tooltip>

        <Tooltip title="删除线">
          <Button size="small" type="text" icon={<StrikethroughOutlined />} onClick={() => execCommand('strikeThrough')} />
        </Tooltip>

        <Divider type="vertical" style={{ margin: '0 4px' }} />

        {/* 字体大小 */}
        <Select size="small" defaultValue="14px" style={{ width: 70 }} options={fontSizes} onChange={(value) => execCommand('fontSize', value)} />

        <Divider type="vertical" style={{ margin: '0 4px' }} />

        {/* 颜色 */}
        <ColorPicker size="small" trigger="hover" onChange={(color) => execCommand('foreColor', color.toHexString())}>
          <Tooltip title="文字颜色">
            <Button size="small" type="text" icon={<FontColorsOutlined />} />
          </Tooltip>
        </ColorPicker>

        <ColorPicker size="small" trigger="hover" onChange={(color) => execCommand('backColor', color.toHexString())}>
          <Tooltip title="背景颜色">
            <Button size="small" type="text" icon={<BgColorsOutlined />} />
          </Tooltip>
        </ColorPicker>

        <Divider type="vertical" style={{ margin: '0 4px' }} />

        {/* 对齐 */}
        <Tooltip title="左对齐">
          <Button size="small" type="text" icon={<AlignLeftOutlined />} onClick={() => execCommand('justifyLeft')} />
        </Tooltip>

        <Tooltip title="居中">
          <Button size="small" type="text" icon={<AlignCenterOutlined />} onClick={() => execCommand('justifyCenter')} />
        </Tooltip>

        <Tooltip title="右对齐">
          <Button size="small" type="text" icon={<AlignRightOutlined />} onClick={() => execCommand('justifyRight')} />
        </Tooltip>

        <Divider type="vertical" style={{ margin: '0 4px' }} />

        {/* 列表 */}
        <Tooltip title="有序列表">
          <Button size="small" type="text" icon={<OrderedListOutlined />} onClick={() => execCommand('insertOrderedList')} />
        </Tooltip>

        <Tooltip title="无序列表">
          <Button size="small" type="text" icon={<UnorderedListOutlined />} onClick={() => execCommand('insertUnorderedList')} />
        </Tooltip>

        <Divider type="vertical" style={{ margin: '0 4px' }} />

        {/* 链接 */}
        <Tooltip title="添加链接">
          <Button
            size="small"
            type="text"
            icon={<LinkOutlined />}
            onClick={() => {
              const url = prompt('请输入链接地址:');
              if (url) {
                execCommand('createLink', url);
              }
            }}
          />
        </Tooltip>

        {/*<Tooltip title="移除链接">*/}
        {/*  <Button size="small" type="text" icon={<UnlinkOutlined />} onClick={() => execCommand('unlink')} />*/}
        {/*</Tooltip>*/}
      </div>
    </div>
  );
};
