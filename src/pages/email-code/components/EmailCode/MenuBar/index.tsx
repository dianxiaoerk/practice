import { FC, memo, useMemo } from 'react';
import styles from './index.less';
import { Redo, Undo, Eraser, CodeXml, Minus, Eye } from 'lucide-react';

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
import { useResponsiveToolbar, ToolbarItem } from './useResponsiveToolbar';
import { OverflowMenu } from './OverflowMenu';
import { EmailCodeProps } from '@/pages/email-code/components/EmailCode';
import { EditorConfig } from '@/pages/email-code/components/EmailCode/configs';

export type MenuBarProps = EditorConfig & {
  /** 源码模式 */
  sourceMode: boolean;
  /** 预览模式 */
  previewMode: boolean;
  onToggleSource: () => void;
  onTogglePreview: () => void;
} & Pick<EmailCodeProps, 'paramConfigs'>;

export const MenuBar: FC<MenuBarProps> = memo(
  ({ sourceMode = false, previewMode = false, onToggleSource, onTogglePreview, paramConfigs, editor, editorState }) => {
    // 定义工具按钮数组，按优先级排序（数字越小越重要，越晚被隐藏）
    const toolbarItems: ToolbarItem[] = useMemo(
      () => [
        {
          key: 'undo',
          element: <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} title={'撤销'} Icon={Undo} />,
          priority: 1,
        },
        {
          key: 'redo',
          element: <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} title={'重做'} Icon={Redo} />,
          priority: 2,
        },
        {
          key: 'clearFormat',
          element: <ToolbarButton onClick={() => editor.chain().focus().unsetAllMarks().run()} title={'清除格式'} Icon={Eraser} />,
          priority: 3,
        },
        {
          key: 'formatBrush',
          element: <FormatBrushes />,
          priority: 4,
        },
        {
          key: 'fontFamily',
          element: <FontFamilySelector editor={editor} editorState={editorState} />,
          priority: 5,
          width: 100,
        },
        {
          key: 'fontSize',
          element: <FontSizeSelector editor={editor} editorState={editorState} />,
          priority: 6,
          width: 60,
        },

        {
          key: 'bold',
          element: <Bold editor={editor} editorState={editorState} />,
          priority: 7,
        },
        {
          key: 'italic',
          element: <Italic editor={editor} editorState={editorState} />,
          priority: 8,
        },
        {
          key: 'underline',
          element: <Underline editor={editor} editorState={editorState} />,
          priority: 9,
        },
        {
          key: 'strikethrough',
          element: <Strikethrough editor={editor} editorState={editorState} />,
          priority: 10,
        },
        {
          key: 'divider1',
          element: <Divider type={'vertical'} />,
          priority: 11,
          width: 16,
        },
        {
          key: 'fontColor',
          element: <FontColorSelector editor={editor} editorState={editorState} />,
          priority: 7,
        },
        {
          key: 'fontBackground',
          element: <FontBackgroundSelector editor={editor} editorState={editorState} />,
          priority: 12,
        },
        {
          key: 'contentBackground',
          element: <ContentBackgroundSelector editor={editor} editorState={editorState} />,
          priority: 13,
        },
        {
          key: 'divider2',
          element: <Divider type={'vertical'} />,
          priority: 14,
          width: 16,
        },
        {
          key: 'alignment',
          element: <AlignmentMethodSelector editor={editor} editorState={editorState} />,
          priority: 15,
        },

        {
          key: 'unorderedList',
          element: (
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              active={editorState.isBulletList}
              title={'无序列表'}
              Icon={UnorderedListOutlined}
            />
          ),
          priority: 16,
        },
        {
          key: 'orderedList',
          element: (
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              active={editorState.isOrderedList}
              title={'有序列表'}
              Icon={OrderedListOutlined}
            />
          ),
          priority: 17,
        },
        {
          key: 'lineHeight',
          element: <LineHeightSelector editor={editor} editorState={editorState} />,
          priority: 18,
          width: 50,
        },
        {
          key: 'divider3',
          element: <Divider type={'vertical'} />,
          priority: 19,
          width: 16,
        },
        {
          key: 'insertImage',
          element: <InsertImage editor={editor} editorState={editorState} />,
          priority: 20,
        },
        {
          key: 'insertTable',
          element: <InsertTable editor={editor} editorState={editorState} />,
          priority: 21,
        },
        {
          key: 'horizontalRule',
          element: <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title={'水平分割线'} Icon={Minus} />,
          priority: 22,
        },
        {
          key: 'preview',
          element: <ToolbarButton onClick={onTogglePreview} active={previewMode} title={'预览'} Icon={Eye} />,
          priority: 23,
        },
        {
          key: 'sourceCode',
          element: <ToolbarButton onClick={onToggleSource} active={sourceMode} title={'源码'} Icon={CodeXml} />,
          priority: 24,
        },
        {
          key: 'divider4',
          element: <Divider type={'vertical'} />,
          priority: 25,
          width: 16,
        },
        {
          key: 'hyperlinks',
          element: <Hyperlinks editor={editor} editorState={editorState} paramConfigs={paramConfigs} />,
          priority: 26,
        },
      ],
      [editor, editorState, sourceMode, previewMode, onToggleSource, onTogglePreview],
    );

    const { visibleItems, overflowItems, containerRef } = useResponsiveToolbar(toolbarItems);

    return (
      <div className={styles.menuBarWrapper} ref={containerRef}>
        <div className={styles.responsiveToolbar}>
          <Space>
            {visibleItems.map((item) => (
              <div key={item.key}>{item.element}</div>
            ))}
          </Space>
          <OverflowMenu items={overflowItems} />
        </div>
      </div>
    );
  },
);
