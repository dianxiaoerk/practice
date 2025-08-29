import { FC, useState, useEffect } from 'react';
import { Select } from '@antd';
import { useFontSize, FONT_SIZES } from './configs';
import { CommonBarProps } from './type';

type FontSizeSelectorProps = CommonBarProps;

export const FontSizeSelector: FC<FontSizeSelectorProps> = ({ editor }) => {
  const { currentSize, setFontSize } = useFontSize(editor);
  const [actualCurrentSize, setActualCurrentSize] = useState(currentSize);

  // 监听编辑器状态变化，更新实际当前字号
  useEffect(() => {
    if (!editor) {
      setActualCurrentSize(currentSize);
      return;
    }

    const updateSize = () => {
      if (editor.isActive('customButton')) {
        // 如果选中了按钮，获取按钮的字号
        const buttonAttrs = editor.getAttributes('customButton');
        const fontSize = buttonAttrs.fontSize || 14;
        setActualCurrentSize(`${fontSize}px`);
      } else {
        // 否则使用正常的文字字号
        setActualCurrentSize(currentSize);
      }
    };

    // 初始化
    updateSize();

    // 监听编辑器状态变化
    editor.on('selectionUpdate', updateSize);
    editor.on('transaction', updateSize);

    return () => {
      editor.off('selectionUpdate', updateSize);
      editor.off('transaction', updateSize);
    };
  }, [editor, currentSize]);

  const handleFontSizeChange = (size: string) => {
    // 检查是否选中了按钮
    if (editor && editor.isActive('customButton')) {
      // 如果选中了按钮，使用 updateButton 命令更新按钮字号
      // 注意：需要先给按钮扩展添加fontSize属性支持
      const fontSize = parseInt(size);
      editor.chain().updateButton({ fontSize }).run();
    } else {
      // 否则使用正常的字号设置
      setFontSize(size);
    }
  };

  return (
    <Select
      value={actualCurrentSize || '14px'}
      style={{ width: 50 }}
      onChange={handleFontSizeChange}
      popupMatchSelectWidth={false}
      // 自定义选中项显示
      labelRender={({ label: _label }) => {
        return (
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {parseInt(actualCurrentSize)}
          </span>
        );
      }}
      // 自定义下拉选项渲染
      optionRender={(option) => {
        return (
          <div
            style={{
              fontSize: option.value,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: 100,
            }}
          >
            <span>文字</span>
            <span style={{ fontSize: 10 }}>{option.value + 'px'}</span>
          </div>
        );
      }}
      options={[
        ...FONT_SIZES.map((item) => ({
          label: item,
          value: item + 'px',
        })),
      ]}
    />
  );
};
