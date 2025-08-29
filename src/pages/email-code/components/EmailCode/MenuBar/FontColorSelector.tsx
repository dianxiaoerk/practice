import { FC, useState, useEffect } from 'react';
import { useTextColor } from './configs';
import { CommonBarProps } from './type';
import { CommonColorSelector } from './CommonColorSelector';
import styles from './index.less';

type FontColorSelectorProps = CommonBarProps;

export const FontColorSelector: FC<FontColorSelectorProps> = ({ editor }) => {
  const { currentColor, setTextColor } = useTextColor(editor);
  const [open, setOpen] = useState(false);
  const [actualCurrentColor, setActualCurrentColor] = useState(currentColor);

  // 监听编辑器状态变化，更新实际当前颜色
  useEffect(() => {
    if (!editor) {
      setActualCurrentColor(currentColor);
      return;
    }

    const updateColor = () => {
      if (editor.isActive('customButton')) {
        // 如果选中了按钮，获取按钮的颜色
        const buttonAttrs = editor.getAttributes('customButton');
        setActualCurrentColor(buttonAttrs.color || '#ffffff');
      } else {
        // 否则使用正常的文字颜色
        setActualCurrentColor(currentColor);
      }
    };

    // 初始化
    updateColor();

    // 监听编辑器状态变化
    editor.on('selectionUpdate', updateColor);
    editor.on('transaction', updateColor);

    return () => {
      editor.off('selectionUpdate', updateColor);
      editor.off('transaction', updateColor);
    };
  }, [editor, currentColor]);

  const handleColorChange = (color: string) => {
    // 检查是否选中了按钮
    if (editor && editor.isActive('customButton')) {
      // 如果选中了按钮，使用 updateButton 命令更新按钮颜色
      editor.chain().updateButton({ color }).run();
    } else {
      // 否则使用正常的文字颜色设置
      setTextColor(color);
    }
  };

  const handleClearColor = () => {
    // 检查是否选中了按钮
    if (editor && editor.isActive('customButton')) {
      // 如果选中了按钮，恢复默认颜色（白色）
      editor.chain().updateButton({ color: '#ffffff' }).run();
    } else {
      // 否则清除正常的文字颜色
      setTextColor('');
    }
  };

  const icon = (
    <div className={styles.colorBarWrapper}>
      <span className={styles.colorBarText}>A</span>
      <span className={styles.colorBar} style={{ background: actualCurrentColor || '#000000', bottom: 3 }}></span>
    </div>
  );

  return (
    <CommonColorSelector
      currentColor={actualCurrentColor}
      onColorChange={handleColorChange}
      onClearColor={handleClearColor}
      title="字体颜色"
      customColorLabel="自定义字体颜色"
      clearButtonLabel="清除字体颜色"
      icon={icon}
      open={open}
      onOpenChange={setOpen}
    />
  );
};
