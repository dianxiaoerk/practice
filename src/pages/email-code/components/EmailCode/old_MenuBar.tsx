// import { useEditorState, type Editor } from '@tiptap/react';
// import { FC, useState, useCallback, useEffect } from 'react';

// import { ToolbarButton } from './ToolbarButton';
// import styles from './index.less';

// import {
//   BoldOutlined,
//   ItalicOutlined,
//   UnderlineOutlined,
//   StrikethroughOutlined,
//   UnorderedListOutlined,
//   OrderedListOutlined,
//   CodeOutlined,
//   FileTextOutlined,
//   UndoOutlined,
//   RedoOutlined,
//   MinusOutlined,
//   ClearOutlined,
//   FontColorsOutlined,
//   BgColorsOutlined,
//   FormatPainterOutlined,
//   DownOutlined,
//   EyeOutlined,
//   PictureOutlined,
//   DownloadOutlined,
//   AlignLeftOutlined,
//   AlignCenterOutlined,
//   AlignRightOutlined,
//   TableOutlined,
//   LineHeightOutlined,
// } from '@ant-design/icons';

// type MenuBarProps = {
//   editor: Editor;
//   sourceMode?: boolean;
//   previewMode?: boolean;
//   onToggleSource?: () => void;
//   onTogglePreview?: () => void;
// };

// // 预设颜色（基于项目变量色板）
// const PRESET_COLORS = [
//   '#000000',
//   '#666666',
//   '#999999',
//   '#cccccc',
//   '#ffffff',
//   '#f53f3f',
//   '#ff7d00',
//   '#ffb800',
//   '#24b488',
//   '#3880ff',
//   '#a486fb',
//   '#ff0f00',
//   '#ff7a00',
//   '#ffdf8c',
//   '#2dcca6',
// ];

// // 字体列表
// const FONT_FAMILIES = [
//   { name: '默认', value: '' },
//   { name: '宋体', value: 'SimSun, serif' },
//   { name: '黑体', value: 'SimHei, sans-serif' },
//   { name: '微软雅黑', value: 'Microsoft YaHei, sans-serif' },
//   { name: 'Arial', value: 'Arial, sans-serif' },
//   { name: 'Times New Roman', value: 'Times New Roman, serif' },
//   { name: 'Helvetica', value: 'Helvetica, sans-serif' },
//   { name: 'Georgia', value: 'Georgia, serif' },
// ];

// // 字号列表
// const FONT_SIZES = [
//   { name: '默认', value: '' },
//   { name: '12px', value: '12px' },
//   { name: '14px', value: '14px' },
//   { name: '16px', value: '16px' },
//   { name: '18px', value: '18px' },
//   { name: '20px', value: '20px' },
//   { name: '24px', value: '24px' },
//   { name: '28px', value: '28px' },
//   { name: '32px', value: '32px' },
//   { name: '36px', value: '36px' },
//   { name: '48px', value: '48px' },
// ];

// export const Old_MenuBar: FC<MenuBarProps> = ({ editor, sourceMode = false, previewMode = false, onToggleSource, onTogglePreview }) => {
//   // Read the current editor's state, and re-render the component when it changes
//   const editorState = useEditorState({
//     editor,
//     selector: (ctx) => {
//       return {
//         isBold: ctx.editor.isActive('bold') ?? false,
//         canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
//         isItalic: ctx.editor.isActive('italic') ?? false,
//         canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
//         isUnderline: ctx.editor.isActive('underline') ?? false,
//         canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
//         isStrike: ctx.editor.isActive('strike') ?? false,
//         canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
//         isCode: ctx.editor.isActive('code') ?? false,
//         canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
//         canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
//         isParagraph: ctx.editor.isActive('paragraph') ?? false,
//         isHeading1: ctx.editor.isActive('heading', { level: 1 }) ?? false,
//         isHeading2: ctx.editor.isActive('heading', { level: 2 }) ?? false,
//         isHeading3: ctx.editor.isActive('heading', { level: 3 }) ?? false,
//         isHeading4: ctx.editor.isActive('heading', { level: 4 }) ?? false,
//         isHeading5: ctx.editor.isActive('heading', { level: 5 }) ?? false,
//         isHeading6: ctx.editor.isActive('heading', { level: 6 }) ?? false,
//         isBulletList: ctx.editor.isActive('bulletList') ?? false,
//         isOrderedList: ctx.editor.isActive('orderedList') ?? false,
//         isCodeBlock: ctx.editor.isActive('codeBlock') ?? false,
//         isBlockquote: ctx.editor.isActive('blockquote') ?? false,
//         canUndo: ctx.editor.can().chain().undo().run() ?? false,
//         canRedo: ctx.editor.can().chain().redo().run() ?? false,
//         textColor: ctx.editor.getAttributes('textStyle').color || '#000000',
//         highlightColor: ctx.editor.getAttributes('highlight').color || null,
//         fontFamily: ctx.editor.getAttributes('textStyle').fontFamily || '',
//         fontSize: ctx.editor.getAttributes('textStyle').fontSize || '',
//         isAlignLeft: ctx.editor.isActive({ textAlign: 'left' }) ?? false,
//         isAlignCenter: ctx.editor.isActive({ textAlign: 'center' }) ?? false,
//         isAlignRight: ctx.editor.isActive({ textAlign: 'right' }) ?? false,
//         // canInsertTable: ctx.editor.can().chain().insertTable().run() ?? false,
//       };
//     },
//   });

//   // 格式刷状态管理
//   const [formatBrushActive, setFormatBrushActive] = useState(false);
//   const [copiedFormat, setCopiedFormat] = useState<any>(null);

//   // 复制当前选中文本的格式
//   const copyFormat = useCallback(() => {
//     if (!editor) return null;

//     // 获取当前位置的格式（选中文本的开始位置或光标位置）
//     const textStyleAttrs = editor.getAttributes('textStyle');
//     const highlightAttrs = editor.getAttributes('highlight');

//     return {
//       textStyle: {
//         color: textStyleAttrs.color || null,
//         fontFamily: textStyleAttrs.fontFamily || null,
//         fontSize: textStyleAttrs.fontSize || null,
//       },
//       highlight: {
//         color: highlightAttrs.color || null,
//       },
//       marks: {
//         bold: editor.isActive('bold'),
//         italic: editor.isActive('italic'),
//         underline: editor.isActive('underline'),
//         strike: editor.isActive('strike'),
//         code: editor.isActive('code'),
//       },
//     };
//   }, [editor]);

//   // 应用格式
//   const applyFormat = useCallback(
//     (format: any) => {
//       if (!format || !editor) return;

//       const { from, to } = editor.state.selection;

//       // 确保有选中的文本
//       if (from === to) return;

//       let chain = editor.chain().focus();

//       // 先清除选中文本的所有格式
//       chain = chain.unsetAllMarks();

//       // 应用文字样式
//       if (format.textStyle.color) {
//         chain = chain.setColor(format.textStyle.color);
//       }
//       if (format.textStyle.fontFamily) {
//         chain = chain.setFontFamily(format.textStyle.fontFamily);
//       }
//       if (format.textStyle.fontSize) {
//         chain = chain.setFontSize(format.textStyle.fontSize);
//       }

//       // 应用背景色
//       if (format.highlight.color) {
//         chain = chain.setHighlight({ color: format.highlight.color });
//       }

//       // 应用格式标记
//       if (format.marks.bold) {
//         chain = chain.setBold();
//       }
//       if (format.marks.italic) {
//         chain = chain.setItalic();
//       }
//       if (format.marks.underline) {
//         chain = chain.setUnderline();
//       }
//       if (format.marks.strike) {
//         chain = chain.setStrike();
//       }
//       if (format.marks.code) {
//         chain = chain.setCode();
//       }

//       chain.run();
//     },
//     [editor],
//   );

//   // 格式刷切换 - 复制格式和激活/取消
//   const toggleFormatBrush = useCallback(() => {
//     if (!formatBrushActive) {
//       // 复制当前格式并激活格式刷
//       const format = copyFormat();
//       if (format) {
//         setCopiedFormat(format);
//         setFormatBrushActive(true);
//       }
//     } else {
//       // 取消格式刷
//       setFormatBrushActive(false);
//       setCopiedFormat(null);
//     }
//   }, [formatBrushActive, copyFormat]);

//   // 监听编辑器选择变化，格式刷激活时自动应用格式
//   useEffect(() => {
//     if (!editor || !formatBrushActive || !copiedFormat) return;

//     const handleMouseUp = () => {
//       // 延迟检查选择状态，确保选择已完成
//       setTimeout(() => {
//         const { from, to } = editor.state.selection;

//         if (from !== to) {
//           // 有选中文本，应用格式并取消格式刷
//           applyFormat(copiedFormat);
//           setFormatBrushActive(false);
//           setCopiedFormat(null);
//         }
//       }, 10);
//     };

//     // 监听鼠标释放事件
//     editor.view.dom.addEventListener('mouseup', handleMouseUp);

//     return () => {
//       editor.view.dom.removeEventListener('mouseup', handleMouseUp);
//     };
//   }, [formatBrushActive, copiedFormat, applyFormat, editor]);

//   // 文字颜色按钮
//   const TextColorButton = () => {
//     const [showColorPicker, setShowColorPicker] = useState(false);

//     const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//       editor.chain().focus().setColor(event.target.value).run();
//     };

//     const handlePresetColorClick = (color: string) => {
//       editor.chain().focus().setColor(color).run();
//       setShowColorPicker(false);
//     };

//     return (
//       <div className={styles.colorButtonWrapper}>
//         <div className={styles.colorButton} onClick={() => setShowColorPicker(!showColorPicker)} title="文字颜色">
//           <FontColorsOutlined />
//           <div className={styles.colorIndicator} style={{ backgroundColor: editorState.textColor }} />
//         </div>
//         {showColorPicker && (
//           <div className={styles.colorPicker}>
//             <div className={styles.colorPresets}>
//               {PRESET_COLORS.map((color) => (
//                 <div key={color} className={styles.colorPreset} style={{ backgroundColor: color }} onClick={() => handlePresetColorClick(color)} />
//               ))}
//             </div>
//             <input type="color" value={editorState.textColor} onChange={handleColorChange} className={styles.colorInput} />
//             <button
//               onClick={() => {
//                 editor.chain().focus().unsetColor().run();
//                 setShowColorPicker(false);
//               }}
//               className={styles.clearButton}
//             >
//               清除颜色
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 背景颜色按钮
//   const HighlightColorButton = () => {
//     const [showHighlightPicker, setShowHighlightPicker] = useState(false);

//     const handleHighlightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//       editor.chain().focus().setHighlight({ color: event.target.value }).run();
//     };

//     const handlePresetHighlightClick = (color: string) => {
//       editor.chain().focus().setHighlight({ color }).run();
//       setShowHighlightPicker(false);
//     };

//     return (
//       <div className={styles.colorButtonWrapper}>
//         <div className={styles.colorButton} onClick={() => setShowHighlightPicker(!showHighlightPicker)} title="背景颜色">
//           <BgColorsOutlined />
//           {editorState.highlightColor && <div className={styles.colorIndicator} style={{ backgroundColor: editorState.highlightColor }} />}
//         </div>
//         {showHighlightPicker && (
//           <div className={styles.colorPicker}>
//             <div className={styles.colorPresets}>
//               {PRESET_COLORS.map((color) => (
//                 <div
//                   key={color}
//                   className={styles.colorPreset}
//                   style={{ backgroundColor: color }}
//                   onClick={() => handlePresetHighlightClick(color)}
//                 />
//               ))}
//             </div>
//             <input type="color" value={editorState.highlightColor || '#ffff00'} onChange={handleHighlightChange} className={styles.colorInput} />
//             <button
//               onClick={() => {
//                 editor.chain().focus().unsetHighlight().run();
//                 setShowHighlightPicker(false);
//               }}
//               className={styles.clearButton}
//             >
//               清除背景
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 字体选择器
//   const FontFamilySelector = () => {
//     const [showFontPicker, setShowFontPicker] = useState(false);

//     const currentFont = FONT_FAMILIES.find((font) => font.value === editorState.fontFamily)?.name || '默认';

//     const handleFontChange = (fontValue: string) => {
//       if (fontValue) {
//         editor.chain().focus().setFontFamily(fontValue).run();
//       } else {
//         editor.chain().focus().unsetFontFamily().run();
//       }
//       setShowFontPicker(false);
//     };

//     return (
//       <div className={styles.selectorWrapper}>
//         <div className={styles.selector} onClick={() => setShowFontPicker(!showFontPicker)} title="字体">
//           <span className={styles.selectorText}>{currentFont}</span>
//           <DownOutlined />
//         </div>
//         {showFontPicker && (
//           <div className={styles.dropdown}>
//             {FONT_FAMILIES.map((font) => (
//               <div
//                 key={font.value}
//                 className={`${styles.dropdownItem} ${font.value === editorState.fontFamily ? styles.dropdownItemActive : ''}`}
//                 onClick={() => handleFontChange(font.value)}
//                 style={{ fontFamily: font.value }}
//               >
//                 {font.name}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 字号选择器
//   const FontSizeSelector = () => {
//     const [showSizePicker, setShowSizePicker] = useState(false);

//     const currentSize = FONT_SIZES.find((size) => size.value === editorState.fontSize)?.name || '默认';

//     const handleSizeChange = (sizeValue: string) => {
//       if (sizeValue) {
//         editor.chain().focus().setFontSize(sizeValue).run();
//       } else {
//         editor.chain().focus().unsetFontSize().run();
//       }
//       setShowSizePicker(false);
//     };

//     return (
//       <div className={styles.selectorWrapper}>
//         <div className={styles.selector} onClick={() => setShowSizePicker(!showSizePicker)} title="字号">
//           <span className={styles.selectorText}>{currentSize}</span>
//           <DownOutlined />
//         </div>
//         {showSizePicker && (
//           <div className={styles.dropdown}>
//             {FONT_SIZES.map((size) => (
//               <div
//                 key={size.value}
//                 className={`${styles.dropdownItem} ${size.value === editorState.fontSize ? styles.dropdownItemActive : ''}`}
//                 onClick={() => handleSizeChange(size.value)}
//                 style={{ fontSize: size.value }}
//               >
//                 {size.name}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 对齐下拉菜单组件
//   const AlignmentDropdown = () => {
//     const [showAlignment, setShowAlignment] = useState(false);

//     const alignmentOptions = [
//       { key: 'left', label: '左对齐', icon: AlignLeftOutlined, active: editorState.isAlignLeft },
//       { key: 'center', label: '居中对齐', icon: AlignCenterOutlined, active: editorState.isAlignCenter },
//       { key: 'right', label: '右对齐', icon: AlignRightOutlined, active: editorState.isAlignRight },
//     ];

//     const currentAlignment = alignmentOptions.find((option) => option.active) ?? alignmentOptions[0];
//     const CurrentAlignmentIcon = currentAlignment.icon;

//     const handleAlignment = (alignment: string) => {
//       editor.chain().focus().setTextAlign(alignment).run();
//       setShowAlignment(false);
//     };

//     return (
//       <div className={styles.selectorWrapper}>
//         <div className={styles.selector} onClick={() => setShowAlignment(!showAlignment)} title="文本对齐">
//           <CurrentAlignmentIcon />
//           <DownOutlined />
//         </div>
//         {showAlignment && (
//           <div className={styles.alignmentDropdown}>
//             {alignmentOptions.map((option) => (
//               <div
//                 key={option.key}
//                 className={`${styles.alignmentItem} ${option.active ? styles.dropdownItemActive : ''}`}
//                 onClick={() => handleAlignment(option.key)}
//               >
//                 <option.icon />
//                 {option.label}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 表格尺寸选择器组件
//   const TableSizeSelector = () => {
//     const [showTableGrid, setShowTableGrid] = useState(false);
//     const [hoverCell, setHoverCell] = useState({ row: 0, col: 0 });

//     const maxRows = 8;
//     const maxCols = 10;

//     const insertTable = (rows: number, cols: number) => {
//       editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run();
//       setShowTableGrid(false);
//     };

//     return (
//       <div className={styles.tableSizeSelector}>
//         <ToolbarButton onClick={() => setShowTableGrid(!showTableGrid)} title="插入表格" Icon={TableOutlined} />
//         {showTableGrid && (
//           <div className={styles.tableGrid}>
//             {Array.from({ length: maxRows }, (_, row) => (
//               <div key={row} className={styles.tableGridRow}>
//                 {Array.from({ length: maxCols }, (_, col) => (
//                   <div
//                     key={col}
//                     className={`${styles.tableGridCell} ${row <= hoverCell.row && col <= hoverCell.col ? styles.active : ''}`}
//                     onMouseEnter={() => setHoverCell({ row, col })}
//                     onClick={() => insertTable(row + 1, col + 1)}
//                   />
//                 ))}
//               </div>
//             ))}
//             <div className={styles.tableSizeLabel}>
//               {hoverCell.row + 1}行 × {hoverCell.col + 1}列
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 行高调整组件
//   const LineHeightSelector = () => {
//     const [showLineHeight, setShowLineHeight] = useState(false);

//     const lineHeightOptions = [
//       { label: '默认', value: '' },
//       { label: '1.0', value: '1.0' },
//       { label: '1.2', value: '1.2' },
//       { label: '1.5', value: '1.5' },
//       { label: '1.8', value: '1.8' },
//       { label: '2.0', value: '2.0' },
//       { label: '2.5', value: '2.5' },
//       { label: '3.0', value: '3.0' },
//     ];

//     const handleLineHeight = (lineHeight: string) => {
//       if (lineHeight) {
//         // 通过CSS样式设置行高
//         editor.chain().focus().setMark('textStyle', { lineHeight }).run();
//       } else {
//         editor.chain().focus().unsetMark('textStyle').run();
//       }
//       setShowLineHeight(false);
//     };

//     return (
//       <div className={styles.selectorWrapper}>
//         <div className={styles.selector} onClick={() => setShowLineHeight(!showLineHeight)} title="行高">
//           <LineHeightOutlined />
//           <DownOutlined />
//         </div>
//         {showLineHeight && (
//           <div className={styles.dropdown}>
//             {lineHeightOptions.map((option) => (
//               <div key={option.value} className={styles.dropdownItem} onClick={() => handleLineHeight(option.value)}>
//                 {option.label}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   // 图片插入功能
//   const insertImage = () => {
//     const input = document.createElement('input');
//     input.type = 'file';
//     input.accept = 'image/*';
//     input.onchange = (event) => {
//       const file = (event.target as HTMLInputElement).files?.[0];
//       if (file) {
//         const reader = new FileReader();
//         reader.onload = (e) => {
//           const src = e.target?.result as string;
//           editor?.chain().focus().setImage({ src }).run();
//         };
//         reader.readAsDataURL(file);
//       }
//     };
//     input.click();
//   };

//   // 邮箱客户端兼容的HTML处理函数（改进版）
//   const processEmailCompatibleHtml = (html: string): string => {
//     const warnings: string[] = [];
//     let processedHTML = html;

//     // 1. 移除不支持的CSS样式和属性
//     processedHTML = processedHTML.replace(/style="[^"]*"/g, (match) => {
//       let styles = match.replace(/style="/g, '').replace(/"/g, '');

//       // 移除不兼容的CSS属性
//       const unsupportedCss = [
//         'border-radius',
//         'box-shadow',
//         'text-shadow',
//         'transform',
//         'transition',
//         'animation',
//         'flex',
//         'grid',
//         'position: fixed',
//         'position: sticky',
//       ];

//       unsupportedCss.forEach((css) => {
//         if (styles.includes(css)) {
//           warnings.push(`检测到不兼容的CSS属性: ${css}`);
//           styles = styles.replace(new RegExp(css + ':[^;]*;?', 'g'), '');
//         }
//       });

//       return styles ? `style="${styles}"` : '';
//     });

//     // 2. 转换现代HTML标签为兼容标签
//     const tagReplacements = {
//       '<strong>': '<b>',
//       '</strong>': '</b>',
//       '<em>': '<i>',
//       '</em>': '</i>',
//     };

//     Object.entries(tagReplacements).forEach(([modern, legacy]) => {
//       processedHTML = processedHTML.replace(new RegExp(modern, 'g'), legacy);
//     });

//     // 3. 处理列表 - 使用相对单位
//     processedHTML = processedHTML.replace(/<ul>/g, '<ul style="margin: 1em 0; padding-left: 2em;">');
//     processedHTML = processedHTML.replace(/<ol>/g, '<ol style="margin: 1em 0; padding-left: 2em;">');
//     processedHTML = processedHTML.replace(/<li>/g, '<li style="margin: 0.25em 0; font-size: 1em;">');

//     // 4. 处理段落间距 - 使用相对单位
//     processedHTML = processedHTML.replace(/<p>/g, '<p style="margin: 1em 0; line-height: 1.6; font-size: 1em;">');

//     // 5. 处理引用块 - 使用相对单位
//     processedHTML = processedHTML.replace(
//       /<blockquote>/g,
//       '<blockquote style="margin: 1em 0; padding: 0.75em 1.25em; border-left: 4px solid #ddd; background-color: #f9f9f9; font-style: italic; font-size: 1em;">',
//     );

//     // 6. 处理链接 - 确保兼容性
//     processedHTML = processedHTML.replace(/<a\s+href="([^"]*)"[^>]*>/g, '<a href="$1" style="color: #0066cc; text-decoration: underline;">');

//     // 7. 处理标题样式 - 使用相对单位和媒体查询适配
//     processedHTML = processedHTML.replace(
//       /<h1>/g,
//       '<h1 style="margin: 1.25em 0 0.625em 0; font-size: 1.8em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<h2>/g,
//       '<h2 style="margin: 1.125em 0 0.5625em 0; font-size: 1.5em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<h3>/g,
//       '<h3 style="margin: 1em 0 0.5em 0; font-size: 1.3em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<h4>/g,
//       '<h4 style="margin: 0.875em 0 0.4375em 0; font-size: 1.1em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<h5>/g,
//       '<h5 style="margin: 0.75em 0 0.375em 0; font-size: 1em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<h6>/g,
//       '<h6 style="margin: 0.625em 0 0.3125em 0; font-size: 0.9em; font-weight: bold; color: #333; line-height: 1.2;">',
//     );

//     // 8. 处理图片 - 使用相对单位
//     processedHTML = processedHTML.replace(/<img([^>]*)>/g, '<img$1 style="max-width: 100%; height: auto; display: block; margin: 0.5em 0;">');

//     // 9. 处理水平线 - 使用相对单位
//     processedHTML = processedHTML.replace(/<hr>/g, '<hr style="border: none; border-top: 1px solid #ddd; margin: 1.5em 0;">');

//     // 10. 处理表格 - 邮箱客户端兼容
//     processedHTML = processedHTML.replace(
//       /<table>/g,
//       '<table style="border-collapse: collapse; width: 100%; margin: 1em 0; border: 1px solid #ddd;">',
//     );
//     processedHTML = processedHTML.replace(
//       /<th>/g,
//       '<th style="border: 1px solid #ddd; padding: 0.5em; background-color: #f5f5f5; font-weight: bold; text-align: left;">',
//     );
//     processedHTML = processedHTML.replace(/<td>/g, '<td style="border: 1px solid #ddd; padding: 0.5em; vertical-align: middle; text-align: left;">');

//     // 处理表格内的p标签，移除默认边距
//     processedHTML = processedHTML.replace(/<(td|th)([^>]*)>([\s\S]*?)<\/\1>/g, (_, tag, attrs, content) => {
//       const processedContent = content.replace(/<p([^>]*)>/g, '<p$1 style="margin: 0; padding: 0;">');
//       return `<${tag}${attrs}>${processedContent}</${tag}>`;
//     });

//     // 11. 生成完整的邮件HTML结构
//     const emailHtml = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
// <html xmlns="http://www.w3.org/1999/xhtml">
// <head>
//     <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
//     <title>邮件内容</title>
//     <style type="text/css">
//         /* 重置样式 */
//         body, table, td, p, a, li, blockquote {
//             -webkit-text-size-adjust: 100%;
//             -ms-text-size-adjust: 100%;
//         }
//         table, td {
//             mso-table-lspace: 0pt;
//             mso-table-rspace: 0pt;
//         }
//         img {
//             -ms-interpolation-mode: bicubic;
//             border: 0;
//             height: auto;
//             line-height: 100%;
//             outline: none;
//             text-decoration: none;
//         }

//         /* 主体样式 */
//         body {
//             margin: 0 !important;
//             padding: 0 !important;
//             background-color: #ffffff;
//             font-family: Arial, 'Microsoft YaHei', 'PingFang SC', sans-serif;
//             font-size: 16px;
//             line-height: 1.6;
//             color: #333333;
//             -webkit-text-size-adjust: 100%;
//             -ms-text-size-adjust: 100%;
//         }

//         /* 容器样式 */
//         .email-container {
//             max-width: 37.5em;
//             margin: 0 auto;
//             background-color: #ffffff;
//             padding: 1.25em;
//         }

//         /* Outlook特定样式 */
//         table[class="body"] {
//             background-color: #ffffff;
//             width: 100%;
//         }

//         /* 移动端适配 - 使用相对单位和基础字体大小调整 */
//         @media only screen and (max-width: 37.5em) {
//             body {
//                 font-size: 14px !important;
//             }
//             .email-container {
//                 width: 100% !important;
//                 max-width: 100% !important;
//                 padding: 1em !important;
//             }
//             h1 { font-size: 1.6em !important; }
//             h2 { font-size: 1.4em !important; }
//             h3 { font-size: 1.2em !important; }
//             h4 { font-size: 1.05em !important; }
//             h5 { font-size: 1em !important; }
//             h6 { font-size: 0.9em !important; }
//             p, li, blockquote {
//                 font-size: 1em !important;
//                 line-height: 1.5 !important;
//             }
//             ul, ol {
//                 padding-left: 1.25em !important;
//             }
//         }

//         /* 极小屏幕适配 */
//         @media only screen and (max-width: 30em) {
//             body {
//                 font-size: 13px !important;
//             }
//             .email-container {
//                 padding: 0.75em !important;
//             }
//             h1 { font-size: 1.5em !important; }
//             h2 { font-size: 1.3em !important; }
//             h3 { font-size: 1.1em !important; }
//         }
//     </style>
//     <!--[if gte mso 9]>
//     <style type="text/css">
//         li {
//             text-indent: -1em;
//         }
//     </style>
//     <![endif]-->
// </head>
// <body>
//     <table class="body" role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
//         <tr>
//             <td>
//                 <div class="email-container">
//                     ${processedHTML}
//                 </div>
//             </td>
//         </tr>
//     </table>
// </body>
// </html>`;

//     // 显示警告（如果有）
//     if (warnings.length > 0) {
//       console.warn('邮件兼容性警告:', warnings);
//     }

//     return emailHtml;
//   };

//   // 导出HTML功能
//   const exportHtml = () => {
//     if (!editor) return;

//     const currentHtml = editor.getHTML();
//     const emailCompatibleHtml = processEmailCompatibleHtml(currentHtml);

//     const blob = new Blob([emailCompatibleHtml], { type: 'text/html;charset=utf-8' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `email-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.html`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className={styles.menuBarWrapper}>
//       <div className={styles.menuBarLeft}>
//         <div className={styles.toolbarGroup}>
//           <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} title="撤销" Icon={UndoOutlined} />
//           <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} title="重做" Icon={RedoOutlined} />
//           <ToolbarButton onClick={() => editor.chain().focus().unsetAllMarks().run()} title="清除格式" Icon={ClearOutlined} />
//           <ToolbarButton
//             onClick={toggleFormatBrush}
//             active={formatBrushActive}
//             title={formatBrushActive ? '格式刷已激活，选中文本将自动应用格式' : '复制当前选中文本的格式'}
//             Icon={FormatPainterOutlined}
//           />

//           <div className={styles.divider} />

//           <FontFamilySelector />
//           <FontSizeSelector />

//           <div className={styles.divider} />

//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleBold().run()}
//             disabled={!editorState.canBold}
//             active={editorState.isBold}
//             title="加粗"
//             Icon={BoldOutlined}
//           />

//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleItalic().run()}
//             disabled={!editorState.canItalic}
//             active={editorState.isItalic}
//             title="斜体"
//             Icon={ItalicOutlined}
//           />
//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleUnderline().run()}
//             disabled={!editorState.canUnderline}
//             active={editorState.isUnderline}
//             title="下划线"
//             Icon={UnderlineOutlined}
//           />
//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleStrike().run()}
//             disabled={!editorState.canStrike}
//             active={editorState.isStrike}
//             title="删除线"
//             Icon={StrikethroughOutlined}
//           />

//           <div className={styles.divider} />

//           <TextColorButton />
//           <HighlightColorButton />

//           <div className={styles.divider} />

//           <AlignmentDropdown />
//           <LineHeightSelector />

//           <div className={styles.divider} />

//           <ToolbarButton onClick={insertImage} title="插入图片" Icon={PictureOutlined} />
//           <TableSizeSelector />

//           <div className={styles.divider} />

//           <ToolbarButton onClick={exportHtml} title="导出HTML" Icon={DownloadOutlined} />

//           <div className={styles.divider} />

//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleBulletList().run()}
//             active={editorState.isBulletList}
//             title="无序列表"
//             Icon={UnorderedListOutlined}
//           />
//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleOrderedList().run()}
//             active={editorState.isOrderedList}
//             title="有序列表"
//             Icon={OrderedListOutlined}
//           />
//           <ToolbarButton
//             onClick={() => editor.chain().focus().toggleBlockquote().run()}
//             active={editorState.isBlockquote}
//             title="引用块"
//             Icon={FileTextOutlined}
//           />
//           <ToolbarButton onClick={onToggleSource} active={sourceMode} title="源码" Icon={CodeOutlined} />

//           <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="水平分割线" Icon={MinusOutlined} />
//         </div>
//       </div>
//       <div className={styles.menuBarRight}>
//         <ToolbarButton onClick={onTogglePreview} active={previewMode} title={previewMode ? '退出预览模式' : '预览邮件效果'} Icon={EyeOutlined} />
//         <ToolbarButton onClick={onToggleSource} active={sourceMode} title={sourceMode ? '切换到富文本编辑' : '切换到源码编辑'} Icon={CodeOutlined} />
//         <span className={styles.modeText}>{sourceMode ? '源码模式' : previewMode ? '预览模式' : '编辑模式'}</span>
//       </div>
//     </div>
//   );
// };
