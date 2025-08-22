import { FC } from 'react';
import { Select } from '@antd';
import { Editor } from '@tiptap/react';
import { useFontFamily, FONT_FAMILIES } from './configs';

type FontFamilySelectorProps = {
  editor: Editor;
};

export const FontFamilySelector: FC<FontFamilySelectorProps> = ({ editor }) => {
  const { currentFont, setFontFamily } = useFontFamily(editor);

  // 根据字体值找到对应的字体配置项
  const getCurrentFontItem = () => {
    return FONT_FAMILIES.find((item) => item.value === currentFont) || FONT_FAMILIES[0]!;
  };

  return (
    <Select
      value={currentFont}
      style={{ width: 90 }}
      onChange={setFontFamily}
      popupMatchSelectWidth={false}
      // 自定义选中项显示
      labelRender={({ label: _label }) => {
        const currentItem = getCurrentFontItem();
        return (
          <span
            style={{
              fontFamily: currentItem.preview,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {currentItem.name}
          </span>
        );
      }}
      // 自定义下拉选项渲染
      optionRender={(option) => {
        const fontItem = FONT_FAMILIES.find((item) => item.value === option.value);
        if (!fontItem) return option.label;

        return (
          <div
            style={{
              fontFamily: fontItem.value,
            }}
          >
            {fontItem.name}
          </div>
        );
      }}
      options={FONT_FAMILIES.map((item) => ({
        label: item.name,
        value: item.value,
      }))}
    />
  );
};
