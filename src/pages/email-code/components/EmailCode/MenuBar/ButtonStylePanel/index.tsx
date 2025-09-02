import React, { FC, useEffect, useState, useRef } from 'react';
import { Space, InputNumber, Input } from '@antd';
import styles from './index.less';
import { BackgroundPopover, BackgroundConfig } from './BackgroundPopover';
import { CommonBarProps } from '@/pages/email-code/components/EmailCode/MenuBar/type';

type ButtonStylePanelProps = CommonBarProps;

export const ButtonStylePanel: FC<ButtonStylePanelProps> = ({ editor, editorState }) => {
  const [buttonAttrs, setButtonAttrs] = useState({
    text: '按钮',
    width: 120,
    height: 40,
    backgroundColor: '#1890ff',
    backgroundImage: '',
    backgroundType: 'color' as 'color' | 'image',
    borderRadius: 4,
  });

  const [backgroundPopoverOpen, setBackgroundPopoverOpen] = useState(false);

  // 使用 ref 来防止快速切换导致的闪烁
  const isButtonSelectedRef = useRef(false);
  const stableButtonSelected = useRef(false);
  const stabilizeTimeoutRef = useRef<NodeJS.Timeout>();

  // 使用防抖来稳定按钮选中状态
  useEffect(() => {
    const currentSelected = editorState.isButtonSelected;
    isButtonSelectedRef.current = currentSelected;

    // 清除之前的定时器
    if (stabilizeTimeoutRef.current) {
      clearTimeout(stabilizeTimeoutRef.current);
    }

    // 如果从未选中变为选中，立即更新
    if (currentSelected && !stableButtonSelected.current) {
      stableButtonSelected.current = true;
      if (editor) {
        const attrs = editor.getAttributes('customButton');
        setButtonAttrs({
          text: attrs.text || '按钮',
          width: attrs.width || 120,
          height: attrs.height || 40,
          backgroundColor: attrs.backgroundColor || '#1890ff',
          backgroundImage: attrs.backgroundImage || '',
          backgroundType: attrs.backgroundType || 'color',
          borderRadius: attrs.borderRadius || 4,
        });
      }
    }
    // 如果从选中变为未选中，延迟更新以防止闪烁
    else if (!currentSelected && stableButtonSelected.current) {
      stabilizeTimeoutRef.current = setTimeout(() => {
        // 再次检查当前状态，如果仍然是未选中，则更新
        if (!isButtonSelectedRef.current) {
          stableButtonSelected.current = false;
        }
      }, 100); // 100ms 延迟，配合改进的事件防护
    }

    return () => {
      if (stabilizeTimeoutRef.current) {
        clearTimeout(stabilizeTimeoutRef.current);
      }
    };
  }, [editor, editorState.isButtonSelected]);

  // 直接更新按钮属性
  const updateButtonAttrs = (newAttrs: Partial<typeof buttonAttrs>) => {
    if (!editor || !editorState.isButtonSelected) return;

    // 获取当前选中的按钮位置
    const { from } = editor.state.selection;

    // 更新属性并重新选中按钮
    editor.chain().updateAttributes('customButton', newAttrs).setNodeSelection(from).run();
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newText = e.target.value;
    setButtonAttrs((prev) => ({ ...prev, text: newText }));
    updateButtonAttrs({ text: newText });
  };

  const handleWidthChange = (value: number | null) => {
    if (value !== null) {
      setButtonAttrs((prev) => ({ ...prev, width: value }));
      updateButtonAttrs({ width: value });
    }
  };

  const handleHeightChange = (value: number | null) => {
    if (value !== null) {
      setButtonAttrs((prev) => ({ ...prev, height: value }));
      updateButtonAttrs({ height: value });
    }
  };

  const handleBorderRadiusChange = (value: number | null) => {
    if (value !== null) {
      setButtonAttrs((prev) => ({ ...prev, borderRadius: value }));
      updateButtonAttrs({ borderRadius: value });
    }
  };

  const handleBackgroundModalConfirm = (config: BackgroundConfig) => {
    setButtonAttrs((prev) => ({
      ...prev,
      backgroundColor: config.backgroundColor,
      backgroundImage: config.backgroundImage,
      backgroundType: config.type,
    }));

    updateButtonAttrs({
      backgroundColor: config.backgroundColor,
      backgroundImage: config.backgroundImage,
      backgroundType: config.type,
    });
  };

  if (!stableButtonSelected.current) {
    return null;
  }

  return (
    <div className={styles.buttonStylePanel}>
      <Space wrap size={[16, 8]}>
        <div className={styles.controlItem}>
          <label>文本：</label>
          <Input value={buttonAttrs.text} onChange={handleTextChange} placeholder="输入按钮文字" size="small" style={{ width: 100 }} />
        </div>

        <div className={styles.controlItem}>
          <label>宽度：</label>
          <InputNumber value={buttonAttrs.width} onChange={handleWidthChange} min={50} max={300} size="small" style={{ width: 70 }} />
          <span>px</span>
        </div>

        <div className={styles.controlItem}>
          <label>高度：</label>
          <InputNumber value={buttonAttrs.height} onChange={handleHeightChange} min={20} max={80} size="small" style={{ width: 70 }} />
          <span>px</span>
        </div>

        <div className={styles.controlItem}>
          <label>圆角：</label>
          <InputNumber value={buttonAttrs.borderRadius} onChange={handleBorderRadiusChange} min={0} max={20} size="small" style={{ width: 70 }} />
          <span>px</span>
        </div>

        <div className={styles.controlItem}>
          <label>背景：</label>
          <BackgroundPopover
            open={backgroundPopoverOpen}
            onOpenChange={setBackgroundPopoverOpen}
            onConfirm={handleBackgroundModalConfirm}
            initialConfig={{
              type: buttonAttrs.backgroundType,
              backgroundColor: buttonAttrs.backgroundColor,
              backgroundImage: buttonAttrs.backgroundImage,
            }}
          >
            <div
              style={{
                cursor: 'pointer',
                padding: '2px',
                borderRadius: '4px',
                border: '1px solid transparent',
                transition: 'border-color 0.2s',
              }}
              title="点击修改背景"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#d9d9d9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              {buttonAttrs.backgroundType === 'color' ? (
                <div
                  style={{
                    width: 24,
                    height: 24,
                    backgroundColor: buttonAttrs.backgroundColor,
                    border: '1px solid #d9d9d9',
                    borderRadius: '6px',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 24,
                    height: 24,
                    backgroundImage: `url(${buttonAttrs.backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid #d9d9d9',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: '#999',
                  }}
                >
                  {!buttonAttrs.backgroundImage && '图'}
                </div>
              )}
            </div>
          </BackgroundPopover>
        </div>
      </Space>
    </div>
  );
};
