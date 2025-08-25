import { FC, memo } from 'react';
import { Editor, useEditorState } from '@tiptap/react';
import styles from './index.less';
import { Redo, Undo, Eraser, BrushCleaning, Image, Grid3X3, Link, CodeXml, Minus } from 'lucide-react';
import { ToolbarButton } from './ToolbarButton';
import {
  BoldOutlined,
  ItalicOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  OrderedListOutlined,
  StrikethroughOutlined,
  UnderlineOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { FontFamilySelector } from './FontFamilySelector';
import { FontSizeSelector } from './FontSizeSelector';
import { Divider, Space } from '@antd';
import { LineHeightSelector } from './LineHeightSelector';
import { AlignmentMethodSelector } from './AlignmentMethodSelector';
import { FontColorSelector } from './FontColorSelector';

export type MenuBarProps = {
  editor: Editor;
  /** 源码模式 */
  sourceMode: boolean;
  onToggleSource: () => void;
};

export const MenuBar: FC<MenuBarProps> = memo(({ editor, sourceMode = false, onToggleSource }) => {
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
        // isCode: ctx.editor.isActive('code') ?? false,
        // canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        // canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        // isParagraph: ctx.editor.isActive('paragraph') ?? false,
        // isHeading1: ctx.editor.isActive('heading', { level: 1 }) ?? false,
        // isHeading2: ctx.editor.isActive('heading', { level: 2 }) ?? false,
        // isHeading3: ctx.editor.isActive('heading', { level: 3 }) ?? false,
        // isHeading4: ctx.editor.isActive('heading', { level: 4 }) ?? false,
        // isHeading5: ctx.editor.isActive('heading', { level: 5 }) ?? false,
        // isHeading6: ctx.editor.isActive('heading', { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive('bulletList') ?? false,
        isOrderedList: ctx.editor.isActive('orderedList') ?? false,
        // isCodeBlock: ctx.editor.isActive('codeBlock') ?? false,
        // isBlockquote: ctx.editor.isActive('blockquote') ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
        // textColor: ctx.editor.getAttributes('textStyle').color || '#000000',
        // highlightColor: ctx.editor.getAttributes('highlight').color || null,
        fontFamily: ctx.editor.getAttributes('textStyle').fontFamily || '',
        // fontSize: ctx.editor.getAttributes('textStyle').fontSize || '',
        // isAlignLeft: ctx.editor.isActive({ textAlign: 'left' }) ?? false,
        // isAlignCenter: ctx.editor.isActive({ textAlign: 'center' }) ?? false,
        // isAlignRight: ctx.editor.isActive({ textAlign: 'right' }) ?? false,
        // canInsertTable: ctx.editor.can().chain().insertTable().run() ?? false,
      };
    },
  });

  return (
    <div className={styles.menuBarWrapper}>
      <Space>
        <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} title={'撤销'} Icon={Undo} />
        <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} title={'重做'} Icon={Redo} />
        <ToolbarButton onClick={() => editor.chain().focus().unsetAllMarks().run()} title={'清除格式'} Icon={Eraser} />
        <ToolbarButton title={'格式刷'} Icon={BrushCleaning} />

        {/* 字体格式 */}
        <FontFamilySelector editor={editor} />
        {/* 字体大小 */}
        <FontSizeSelector editor={editor} />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
          active={editorState.isBold}
          title={'加粗'}
          Icon={BoldOutlined}
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
          active={editorState.isItalic}
          title={'斜体'}
          Icon={ItalicOutlined}
        />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editorState.canUnderline}
          active={editorState.isUnderline}
          title={'下划线'}
          Icon={UnderlineOutlined}
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
          active={editorState.isStrike}
          title={'删除线'}
          Icon={StrikethroughOutlined}
        />
        <Divider type={'vertical'} />
        {/* <div className={styles.divider} /> */}
        {/* 字体颜色 */}
        <FontColorSelector editor={editor} />
        <span>选中背景颜色</span>
        {/* 对齐方式 */}
        <AlignmentMethodSelector editor={editor} />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editorState.isBulletList}
          title={'无序列表'}
          Icon={UnorderedListOutlined}
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editorState.isOrderedList}
          title={'有序列表'}
          Icon={OrderedListOutlined}
        />
        <ToolbarButton title={'增加缩进'} Icon={MenuUnfoldOutlined} />
        <ToolbarButton title={'减少缩进'} Icon={MenuFoldOutlined} />
        {/*行高*/}
        <LineHeightSelector editor={editor} />

        <Divider type={'vertical'} />
        {/* <div className={styles.divider} /> */}
        <ToolbarButton title={'插入图片'} Icon={Image} />
        <ToolbarButton title={'插入表格'} Icon={Grid3X3} />
        <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title={'水平分割线'} Icon={Minus} />
        <ToolbarButton onClick={onToggleSource} active={sourceMode} title={'源码'} Icon={CodeXml} />
        <Divider type={'vertical'} />
        {/* <div className={styles.divider} /> */}
        <ToolbarButton title={'插入超链接'} Icon={Link} />
      </Space>
    </div>
  );
});
