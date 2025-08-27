import { FC, memo } from 'react';
import styles from './index.less';
import { Redo, Undo, Eraser, CodeXml, Minus } from 'lucide-react';

import { ToolbarButton } from './ToolbarButton';
import { OrderedListOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { FontFamilySelector } from './FontFamilySelector';
import { FontSizeSelector } from './FontSizeSelector';
import { Divider, Space } from '@antd';
import { LineHeightSelector } from './LineHeightSelector';
import { AlignmentMethodSelector } from './AlignmentMethodSelector';
import { FontColorSelector } from './FontColorSelector';
import { FontBackgroundSelector } from './FontBackgroundSelector';
import { ContentBackgroundSelector } from './ContentBackgroundSelector';
import { FormatBrushes } from './FormatBrushes';
import { Hyperlinks } from './Hyperlinks';
import { InsertImage } from './InsertImage';
import { InsertTable } from './InsertTable';
import { Bold } from './BasicControl/Bold';
import { Italic } from './BasicControl/Italic';
import { Underline } from './BasicControl/Underline';
import { Strikethrough } from './BasicControl/Strikethrough';
import { useEmailCodeContext } from '../emailCodeContext';

export type MenuBarProps = {
  /** 源码模式 */
  sourceMode: boolean;
  onToggleSource: () => void;
};

export const MenuBar: FC<MenuBarProps> = memo(({ sourceMode = false, onToggleSource }) => {
  const { editor, editorState } = useEmailCodeContext();

  return (
    <div className={styles.menuBarWrapper}>
      <Space>
        {/* 撤销 */}
        <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} title={'撤销'} Icon={Undo} />
        {/* 重做 */}
        <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} title={'重做'} Icon={Redo} />
        {/* 清除格式 */}
        <ToolbarButton onClick={() => editor.chain().focus().unsetAllMarks().run()} title={'清除格式'} Icon={Eraser} />
        {/*格式刷*/}
        <FormatBrushes />

        {/* 字体格式 */}
        <FontFamilySelector editor={editor} />
        {/* 字体大小 */}
        <FontSizeSelector editor={editor} />
        {/* 加粗 */}
        <Bold />
        {/*<ToolbarButton*/}
        {/*  onClick={() => editor.chain().focus().toggleBold().run()}*/}
        {/*  disabled={!editorState.canBold}*/}
        {/*  active={editorState.isBold}*/}
        {/*  title={'加粗'}*/}
        {/*  Icon={BoldOutlined}*/}
        {/*/>*/}
        {/* 斜体 */}
        <Italic />
        {/* 下划线 */}
        <Underline />
        {/* 删除线 */}
        <Strikethrough />
        <Divider type={'vertical'} />
        {/* 字体颜色 */}
        <FontColorSelector editor={editor} />
        {/* 字体背景颜色 */}
        <FontBackgroundSelector editor={editor} />
        {/* 内容背景颜色 */}
        <ContentBackgroundSelector editor={editor} />
        {/* 对齐方式 */}
        <AlignmentMethodSelector editor={editor} />
        {/* 无序列表 */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editorState.isBulletList}
          title={'无序列表'}
          Icon={UnorderedListOutlined}
        />
        {/* 有序列表 */}
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editorState.isOrderedList}
          title={'有序列表'}
          Icon={OrderedListOutlined}
        />
        {/*<ToolbarButton onClick={() => editor.chain().focus().indent().run()} title={'增加缩进'} Icon={MenuUnfoldOutlined} />*/}
        {/*<ToolbarButton onClick={() => editor.chain().focus().outdent().run()} title={'减少缩进'} Icon={MenuFoldOutlined} />*/}
        {/*行高*/}
        <LineHeightSelector editor={editor} />
        <Divider type={'vertical'} />
        {/* 插入图片 */}
        <InsertImage />
        {/* 插入表格 */}
        <InsertTable />
        {/* 水平分割线 */}
        <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title={'水平分割线'} Icon={Minus} />
        {/* 源码 */}
        <ToolbarButton onClick={onToggleSource} active={sourceMode} title={'源码'} Icon={CodeXml} />
        <Divider type={'vertical'} />
        {/* 链接 */}
        <Hyperlinks />
      </Space>
    </div>
  );
});
