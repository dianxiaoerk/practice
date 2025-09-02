import React from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import { NodeViewProps } from '@tiptap/core';
import { CustomButtonAttributes } from './CustomButtonExtension';

export const CustomButtonNodeView: React.FC<NodeViewProps> = ({ node, selected, getPos, editor }) => {
  const attrs = node.attrs as CustomButtonAttributes;
  const {
    text = '按钮',
    width = 120,
    height = 40,
    backgroundColor = '#1890ff',
    backgroundImage = '',
    backgroundType = 'color',
    color = '#ffffff',
    borderRadius = 4,
    href = '',
    fontSize = 14,
    underline = false,
    strikethrough = false,
    key,
  } = attrs;

  // 构建文本装饰样式
  const textDecorations = [];
  if (underline) textDecorations.push('underline');
  if (strikethrough) textDecorations.push('line-through');
  const textDecorationStyle = textDecorations.length > 0 ? textDecorations.join(' ') : 'none';

  // 根据背景类型构建背景样式
  const backgroundStyle: React.CSSProperties = {};
  if (backgroundType === 'image' && backgroundImage) {
    backgroundStyle.backgroundImage = `url(${backgroundImage})`;
    backgroundStyle.backgroundSize = 'cover';
    backgroundStyle.backgroundPosition = 'center';
    backgroundStyle.backgroundRepeat = 'no-repeat';
    backgroundStyle.backgroundColor = 'transparent';
  } else {
    backgroundStyle.backgroundColor = backgroundColor;
  }

  const buttonStyle: React.CSSProperties = {
    display: 'inline-block',
    width: `${width}px`,
    height: `${height}px`,
    ...backgroundStyle,
    color,
    borderRadius: `${borderRadius}px`,
    textAlign: 'center',
    lineHeight: `${height}px`,
    textDecoration: textDecorationStyle,
    border: selected ? '2px solid #1890ff' : 'none',
    cursor: 'pointer',
    fontSize: `${fontSize}px`,
    fontWeight: 500,
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    boxSizing: 'border-box',
    // 防止文字选择的额外属性
    WebkitTouchCallout: 'none',
    WebkitTapHighlightColor: 'transparent',
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // 如果是在编辑模式下点击，选中这个节点
    if (editor && getPos && typeof getPos === 'function') {
      const pos = getPos();
      if (typeof pos === 'number') {
        editor.chain().setNodeSelection(pos).run();
        return;
      }
    }

    // 如果有链接且不是编辑模式，打开链接
    if (href) {
      window.open(href, '_blank');
    }
  };

  // 防止鼠标按下时开始文字选择
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // 立即选中按钮节点
    if (editor && getPos && typeof getPos === 'function') {
      const pos = getPos();
      if (typeof pos === 'number') {
        editor.chain().setNodeSelection(pos).run();
      }
    }
  };

  // 防止鼠标移动时的选择行为
  const handleMouseMove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // 防止双击选择文字
  const handleDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <NodeViewWrapper as={'span'} className="custom-button-node-view">
      {href ? (
        <a
          href={href}
          style={buttonStyle}
          onClick={handleClick}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onDoubleClick={handleDoubleClick}
          data-type="custom-button"
          data-key={key}
        >
          {text}
        </a>
      ) : (
        <span
          style={buttonStyle}
          onClick={handleClick}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onDoubleClick={handleDoubleClick}
          data-type="custom-button"
        >
          {text}
        </span>
      )}
    </NodeViewWrapper>
  );
};
