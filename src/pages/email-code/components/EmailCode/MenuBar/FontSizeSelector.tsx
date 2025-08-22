import { FC } from 'react';
import { Select } from '@antd';
import { Editor } from '@tiptap/react';
import { useFontSize, FONT_SIZES } from './configs';

type FontSizeSelectorProps = {
  editor: Editor;
};

export const FontSizeSelector: FC<FontSizeSelectorProps> = ({ editor }) => {
  const { currentSize, setFontSize } = useFontSize(editor);

  return (
    <Select
      value={currentSize || '14px'}
      style={{ width: 50 }}
      onChange={setFontSize}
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
            {parseInt(currentSize)}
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
