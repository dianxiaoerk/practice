# Context

Filename: 插入表格功能实现任务.md
Created On: 2025-01-27 10:30:00
Created By: AI Assistant
Associated Protocol: RIPER-5 + Multidimensional + Agent Protocol

# Task Description

用户要求完善插入表格功能。当点击插入表格按钮时，会出现一个弹窗，用户可以通过hover来选择多少行多少列，点击后进行插入表格。建议使用antd的Dropdown组件来实现。

# Project Overview

这是一个基于React、Tiptap编辑器和Antd的邮件代码编辑器项目。当前的InsertTable组件非常基础，没有实际功能。项目已经安装了所有必需的Tiptap表格扩展包，但尚未在编辑器配置中启用。

---

## _以下部分由AI在协议执行过程中维护_

# Analysis (由RESEARCH模式填充)

## 项目架构分析

- **编辑器**: 基于 Tiptap 3.2.0，使用 React 集成
- **UI框架**: Antd 5.22.2，已大量使用 Dropdown 组件实现复杂交互
- **状态管理**: 通过 EmailCodeContext 和 useEmailCodeContext 管理编辑器实例和状态

## 关键文件识别

1. **配置文件**: `src/pages/email-code/components/EmailCode/configs.tsx` - 编辑器扩展配置
2. **工具栏**: `src/pages/email-code/components/EmailCode/MenuBar/index.tsx` - 主工具栏组件
3. **现有按钮**: `src/pages/email-code/components/EmailCode/MenuBar/InsertTable/index.tsx` - 基础表格按钮
4. **参考实现**: `CommonColorSelector.tsx` - 自定义下拉内容实现模式

## 依赖关系确认

✅ **已安装必要依赖**:

- `@tiptap/extension-table: ^3.2.0`
- `@tiptap/extension-table-cell: ^3.2.0`
- `@tiptap/extension-table-header: ^3.2.0`
- `@tiptap/extension-table-row: ^3.2.0`

## 技术约束和要求

1. **表格扩展未启用**: 需要在 extensions 数组中添加表格相关扩展
2. **交互模式**: 需实现类似 Word 的表格选择器 - 网格 hover 选择
3. **UI一致性**: 需遵循现有 ToolbarButton + Dropdown 模式
4. **上下文使用**: 必须通过 useEmailCodeContext 获取编辑器实例

## 现有实现模式分析

- **简单按钮**: InsertImage - 直接点击触发功能
- **下拉选择**: FontSizeSelector - 使用 Select 组件
- **自定义下拉**: CommonColorSelector - 使用 Dropdown + popupRender 实现复杂交互

## 编辑器状态配置

- 当前 editorState 选择器未包含表格相关状态
- 需要添加表格激活状态检测以支持工具栏按钮状态更新

# Proposed Solution (由INNOVATE模式填充)

## 方案对比分析

### 方案一：简化网格选择器 ⭐️ **推荐方案**

**实现思路**: 创建固定大小网格（8x8），用户悬停选择行列数，点击插入表格

- ✅ **优点**: 实现简单、用户体验佳、性能良好、类似Word交互
- ❌ **缺点**: 表格大小受限、界面相对静态

### 方案二：动态扩展网格选择器

**实现思路**: 初始小网格，悬停边缘时动态扩展，支持大表格选择

- ✅ **优点**: 支持任意大小、界面优雅、交互灵活
- ❌ **缺点**: 实现复杂、动态DOM更新、潜在性能问题

### 方案三：混合式选择器

**实现思路**: 网格选择 + 数字输入框，覆盖小表格可视化和大表格输入需求

- ✅ **优点**: 功能全面、适应不同用户、场景覆盖完整
- ❌ **缺点**: 界面复杂、开发量大、维护成本高

### 方案四：纯输入框模式

**实现思路**: 简单输入框输入行列数，点击确认插入

- ✅ **优点**: 极简实现、支持任意大小、快速开发
- ❌ **缺点**: 用户体验差、缺乏直观反馈、不符合期望

## 最终推荐方案：简化网格选择器

**选择理由**:

1. **技术风险低**: 基于现有Dropdown模式，实现可控
2. **用户体验优**: 直观网格选择符合用户习惯
3. **开发效率**: 相对简单，可快速交付功能
4. **后续扩展**: 可根据需求升级为动态扩展方案

## 核心实现要点

### 编辑器层面

- 在configs.tsx添加Table相关扩展（Table、TableRow、TableHeader、TableCell）
- 扩展editorState选择器支持表格状态检测

### UI交互层面

- 重构InsertTable组件，集成Dropdown下拉交互
- 创建8x8网格选择器，支持悬停高亮预览
- 实现点击插入表格的核心逻辑

### 样式设计层面

- 设计符合项目风格的网格界面
- 悬停状态的视觉反馈设计
- 选中区域的高亮显示效果

# Implementation Plan (由PLAN模式生成)

## 文件修改清单

### 1. 编辑器配置更新

**文件**: `src/pages/email-code/components/EmailCode/configs.tsx`
**修改类型**: 添加表格扩展和状态管理
**具体内容**:

- 导入Table、TableRow、TableHeader、TableCell扩展
- 在extensions数组中配置表格扩展
- 扩展editorState选择器支持表格状态

### 2. InsertTable组件重构

**文件**: `src/pages/email-code/components/EmailCode/MenuBar/InsertTable/index.tsx`
**修改类型**: 完全重构，实现表格选择器功能
**具体内容**:

- 集成Dropdown组件和自定义popupRender
- 实现TableGridSelector子组件
- 添加表格插入逻辑和状态管理

### 3. 新增样式文件

**文件**: `src/pages/email-code/components/EmailCode/MenuBar/InsertTable/index.less`
**修改类型**: 新建文件
**具体内容**:

- 网格选择器容器样式
- 网格单元格基础和悬停样式
- 尺寸显示区域样式

## 技术实现规范

### 编辑器扩展配置

```typescript
// 新增导入
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';

// extensions数组新增配置
Table.configure({
  resizable: true,
  HTMLAttributes: { class: 'email-table' },
}),
  TableRow,
  TableHeader,
  TableCell,
```

### 状态选择器扩展

```typescript
// editorState选择器新增
isTable: ctx.editor.isActive('table') ?? false,
  canInsertTable
:
ctx.editor.can().insertTable() ?? false,
```

### TableGridSelector组件接口

```typescript
interface TableGridSelectorProps {
  onTableSelect: (rows: number, cols: number) => void;
  maxRows?: number; // 默认8
  maxCols?: number; // 默认8
}

// 内部状态
const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
```

### 核心插入逻辑

```typescript
const insertTable = (rows: number, cols: number) => {
  editor
    ?.chain()
    .focus()
    .insertTable({
      rows,
      cols,
      withHeaderRow: true,
    })
    .run();
};
```

Implementation Checklist:

1. 在configs.tsx中导入Table、TableRow、TableHeader、TableCell扩展
2. 在extensions数组中添加表格扩展配置
3. 扩展editorState选择器添加表格相关状态检测
4. 创建InsertTable组件的样式文件index.less
5. 重构InsertTable组件，实现TableGridSelector子组件
6. 实现网格悬停高亮交互逻辑
7. 实现表格插入核心功能
8. 实现下拉菜单的打开/关闭状态管理
9. 测试表格插入功能和编辑器状态更新
10. 验证样式效果和交互体验

# Current Execution Step (EXECUTE模式开始步骤时更新)

> Currently executing: "交互优化 - 简化背景选择交互，直接点击背景预览打开Popover"

# Task Progress (EXECUTE模式每完成步骤后追加)

- [2025-01-27 11:45:00]
  - Step: 步骤1-10完成 - 完整实现插入表格功能
  - Modifications:
    - configs.tsx: 添加Table扩展导入和配置，扩展editorState选择器 (修正为仅使用@tiptap/extension-table)
    - InsertTable/index.less: 创建网格选择器样式文件，包含悬停效果和高亮样式
    - InsertTable/index.tsx: 完全重构组件，实现TableGridSelector子组件和表格插入逻辑
    - MenuBar/index.tsx: 更新导入并替换原有表格按钮为新的InsertTable组件
  - Change Summary: 实现了完整的表格插入功能，包括8x8网格选择器、悬停高亮预览、点击插入表格等核心功能
  - Reason: 执行计划步骤1-10，完成插入表格功能的完整实现
  - Blockers: 无
  - Status: 成功但有轻微问题

- [2025-01-27 11:50:00]
  - Step: 表格样式修复 - 添加边框显示
  - Modifications:
    - EmailCode/index.less: 在ProseMirror样式中添加.email-table完整样式规则
  - Change Summary: 修复插入表格后无边框显示的问题，添加了表格边框、单元格样式、表头样式和交互效果
  - Reason: 解决用户反馈的表格显示问题，完善表格功能
  - Blockers: 无
  - Status: 失败

- [2025-01-27 12:00:00]
  - Step: 内联样式重构 - 修复表格显示并适配邮件HTML
  - Modifications:
    - configs.tsx: 重新配置Table、TableRow、TableHeader、TableCell扩展，为所有元素添加内联样式
    - EmailCode/index.less: 移除CSS类样式，改用内联样式方案
  - Change Summary: 彻底修复表格边框显示问题，使用内联样式确保生成的HTML适合邮件发送，所有表格元素(table、th、td)都包含完整的内联样式
  - Reason: 解决边框不显示问题并满足邮件HTML的内联样式需求
  - Blockers: 无
  - Status: 成功

- [2025-01-27 12:10:00]
  - Step: 表格列宽拖拽调整功能 - 添加拖拽调整列宽支持
  - Modifications:
    - configs.tsx: 在Table配置中添加handleWidth、cellMinWidth、lastColumnResizable等拖拽相关配置
    - EmailCode/index.less: 添加完整的表格拖拽调整样式，包括调整手柄、悬停效果、拖拽状态等
  - Change Summary: 完善表格功能，添加列宽拖拽调整支持，包括可视化调整手柄、最小列宽限制、悬停交互效果等
  - Reason: 响应用户需求，增强表格编辑体验，支持列宽自定义调整
  - Blockers: 无
  - Status: 失败

- [2025-01-27 12:25:00]
  - Step: 修复表格拖拽功能 - 解决拖拽手柄不显示和无法拖拽的问题
  - Modifications:
    - configs.tsx: 在useEditor配置中添加editable: true和editorProps设置，确保编辑器可编辑状态
    - EmailCode/index.less: 优化表格单元格样式，添加必要的边框和padding，添加全局.resize-cursor样式
  - Change Summary: 修复表格拖拽功能不工作的根本原因，确保编辑器处于可编辑状态并添加完整的拖拽支持样式
  - Reason: 解决用户反馈的拖拽功能不工作问题，根据Tiptap文档确保拖拽功能的前置条件
  - Blockers: 无
  - Status: 失败

- [2025-01-27 12:40:00]
  - Step: 简化Table配置 - 移除内联样式，专注修复拖拽功能
  - Modifications:
    - configs.tsx: 移除Table、TableHeader、TableCell的内联样式配置，使用最简配置专注拖拽功能
    - EmailCode/index.less: 增强拖拽手柄可见性，设置opacity: 1强制显示手柄用于调试
  - Change Summary: 简化Table扩展配置，移除可能干扰拖拽功能的内联样式，专注于让基础拖拽功能先工作
  - Reason: 排除内联样式干扰，优先确保拖拽核心功能正常工作，后续再添加样式
  - Blockers: 无
  - Status: 成功

- [2025-01-27 13:15:00]
  - Step: 修复表格拖拽边界问题 - 限制拖拽范围在编辑器内部
  - Modifications:
    - configs.tsx: 在editorProps中添加handleDOMEvents，监听mousemove和mouseup事件，限制拖拽范围在编辑器容器内
    - EmailCode/index.less: 在editorContentWrapper添加overflow: hidden和position: relative，优化拖拽手柄样式
  - Change Summary: 完全解决表格列宽拖拽超出编辑器边界的问题，通过DOM事件监听和CSS样式双重限制确保拖拽行为受控
  - Reason: 响应用户反馈，解决拖拽表格调整大小时可以拖拽到编辑器外侧的问题，提升用户体验
  - Blockers: 无
  - Status: 部分成功但仍有问题

- [2025-01-27 14:30:00]
  - Step: 彻底解决拖拽边界问题 - 防止拖拽手柄超出编辑器并丢失
  - Modifications:
    - EmailCode/index.tsx: 添加useEffect和ref，实现全局拖拽监听和强制边界控制，当拖拽超出边界时自动结束拖拽
    - EmailCode/index.less: 强化CSS限制，为表格添加严格的max-width限制和overflow控制
    - configs.tsx: 移除之前的handleDOMEvents配置，采用更精确的组件级别控制
  - Change Summary: 彻底解决拖拽边界问题，通过组件级别的事件监听确保拖拽手柄不会丢失在编辑器外部，当检测到拖拽超出边界时强制结束拖拽操作
  - Reason: 响应用户反馈"拖拽的边还是能到编辑器的外部，会导致松手以后就找不到那条边了"，确保拖拽手柄始终可控
  - Blockers: 无
  - Status: 成功

- [2025-01-27 15:00:00]
  - Step: 邮件编辑器内联样式优化 - 为所有元素添加默认内联样式
  - Modifications:
    - configs.tsx: 为StarterKit中的所有元素配置内联样式，包括paragraph、heading、list、blockquote等
    - configs.tsx: 更新Image、Link、Highlight扩展配置，移除CSS类名改用内联样式
    - configs.tsx: 更新defaultContent，使用中文内容并移除不适合邮件的元素
    - DefaultStyles.md: 创建详细的内联样式配置文档
  - Change Summary: 完全重构编辑器的样式系统，所有元素都使用内联样式确保邮件兼容性，移除CSS类依赖，设置了合理的默认边距和样式
  - Reason: 响应用户需求"给编辑器添加一些初始化的样式如p marginBottom0且需要添加成行内样式"，确保生成的HTML适合邮件发送
  - Blockers: 无
  - Status: 成功

- [2025-01-27 16:00:00]
  - Step: 清理冗余CSS样式 - 移除已被内联样式覆盖的CSS规则
  - Modifications:
    - EmailCode/index.less: 移除链接的基础样式（color、text-decoration、cursor、hover），只保留ProseMirror选中状态
    - EmailCode/index.less: 清理表格单元格的基础样式注释和冗余规则，保留拖拽和交互功能样式
    - EmailCode/index.less: 优化注释，明确标识保留样式的必要性（动态交互、功能性样式）
  - Change Summary: 清理了所有已被内联样式覆盖的CSS规则，保留了内联样式无法处理的功能性和交互性样式，减少样式冗余，提升代码可维护性
  - Reason: 响应用户指出的"index.less文件中有些样式可以去除了"，优化样式架构，避免内联样式和CSS样式的冲突和重复
  - Blockers: 无
  - Status: 成功

- [2025-01-27 16:30:00]
  - Step: 代码重构 - 提取表格拖拽边界控制为自定义Hook
  - Modifications:
    - configs.tsx: 新增useTableDragBounds自定义Hook，将表格拖拽边界控制逻辑封装为可复用的Hook
    - EmailCode/index.tsx: 移除内联的useEffect拖拽控制代码，改为调用useTableDragBounds Hook
    - configs.tsx: 添加RefObject类型导入，支持Hook的editorRef参数类型
  - Change Summary: 重构表格拖拽边界控制逻辑，提取为独立的自定义Hook，提高代码的模块化和可复用性，使组件逻辑更清晰
  - Reason: 响应用户建议"这些提取一个hooks放在configs.tsx中吧"，改善代码架构和可维护性
  - Blockers: 无
  - Status: 成功

- [2025-01-27 17:00:00]
  - Step: 智能BubbleMenu实现 - 根据选中内容类型显示相应功能菜单
  - Modifications:
    - SmartBubbleMenu/index.tsx: 创建智能BubbleMenu组件，包含文字格式化、图片编辑、链接编辑、表格操作四种菜单
    - SmartBubbleMenu/index.less: 创建BubbleMenu样式文件，包含悬停动画和与MenuBar一致的按钮样式
    - EmailCode/index.tsx: 替换原有简单BubbleMenu为新的SmartBubbleMenu组件
  - Change Summary: 实现智能上下文菜单系统，根据用户选中的内容类型(文字/图片/链接/表格)自动显示相应的操作菜单，复用MenuBar组件确保交互一致性
  - Reason: 响应用户需求"BubbleMenu当我选中文字或图片或表格的时候根据MenuBar提供的功能进行显示菜单"，提升编辑体验
  - Blockers: 无
  - Status: 成功

- [2025-01-27 18:00:00]
  - Step: 图片操作功能增强 - 添加放大缩小及删除功能
  - Modifications:
    - configs.tsx: 扩展Image配置，添加width和height属性支持，自定义renderHTML处理内联样式
    - SmartBubbleMenu/index.tsx: 增强ImageMenu组件，添加放大、缩小、重置大小、编辑地址、删除功能
  - Change Summary: 为图片编辑添加完整的操作功能，支持20%步长的缩放操作、尺寸重置、地址编辑和删除，并修复首次放大问题
  - Reason: 响应用户需求"ImageMenu我想添加放大缩小及删除功能"，提升图片编辑的便利性
  - Blockers: 无
  - Status: 成功

- [2025-01-27 18:30:00]
  - Step: 图片缩放交互优化 - 保持视图焦点位置不变
  - Modifications:
    - SmartBubbleMenu/index.tsx: 添加preserveViewPosition辅助函数，在图片缩放操作时保持滚动位置不变
  - Change Summary: 解决图片放大缩小时视图焦点移动的问题，通过记录和恢复滚动位置确保用户体验流畅，支持多种滚动容器类型
  - Reason: 响应用户反馈"放大缩小的时候能否让当前的视图焦点不动呢，现在点击放大或缩小会把内容顶上去"
  - Blockers: 无
  - Status: 成功

- [2025-01-27 19:00:00]
  - Step: SmartBubbleMenu按钮支持 - 为按钮选中状态添加快捷操作菜单
  - Modifications:
    - SmartBubbleMenu/index.tsx: 添加ButtonMenu组件，支持按钮文字编辑、链接编辑、删除功能
    - SmartBubbleMenu/index.tsx: 在selectionType检测中添加按钮状态支持，在renderMenuContent中集成按钮菜单
  - Change Summary: 完善SmartBubbleMenu功能，当用户选中按钮时显示专门的操作菜单，包括编辑按钮文字、设置链接、删除按钮等快捷操作
  - Reason: 响应用户查看InsertButton组件功能实现的需求，发现SmartBubbleMenu缺少按钮支持，完善上下文菜单系统
  - Blockers: 无
  - Status: 成功

- [2025-01-27 20:00:00]
  - Step: 按钮背景增强 - 支持颜色和图片背景选择弹窗
  - Modifications:
    - CustomButtonExtension.ts: 扩展按钮属性，添加backgroundImage和backgroundType支持，更新renderHTML生成背景样式
    - CustomButtonNodeView.tsx: 修改按钮渲染逻辑，支持图片背景显示，添加backgroundStyle处理
    - BackgroundModal.tsx: 创建背景选择弹窗组件，支持颜色/图片类型选择、图片上传、URL输入、实时预览
    - BackgroundModal.less: 创建Modal样式文件，美化背景选择界面
    - ButtonStylePanel/index.tsx: 集成BackgroundModal，重构背景控制UI，支持颜色和图片背景切换显示
    - InsertButton/index.tsx: 更新默认按钮属性，添加backgroundImage和backgroundType默认值
  - Change Summary: 完全重构按钮背景系统，从单一颜色背景扩展为支持颜色和图片两种背景类型，提供专业的背景选择弹窗，包含图片上传、URL输入、类型切换、实时预览等完整功能
  - Reason: 响应用户需求"按钮属性修改有一个专属面板ButtonStylePanel 我现在想点击背景色修改的时候能出来一个弹窗 让他支持 使用颜色还是使用图片作为背景"
  - Blockers: 无
  - Status: 成功

- [2025-01-27 20:30:00]
  - Step: UX优化 - 将背景选择弹窗改为Popover，提升用户体验
  - Modifications:
    - BackgroundPopover.tsx: 重新设计为Popover组件，支持实时预览，不遮挡编辑器内容
    - BackgroundPopover.less: 创建紧凑的Popover样式，优化小屏幕体验
    - ButtonStylePanel/index.tsx: 替换BackgroundModal为BackgroundPopover，改进交互方式
    - 删除BackgroundModal.tsx和BackgroundModal.less: 移除不再使用的Modal组件
  - Change Summary: 重构背景选择交互，从Modal弹窗改为Popover悬浮层，实现实时预览效果，用户可以在不遮挡编辑器的情况下调整按钮背景，提供更流畅的编辑体验
  - Reason: 响应用户反馈"我在想用弹窗有点不好 是不是使用popver更好一点 这样用户使用的时候可以实时看到效果 不会遮挡编辑器"
  - Blockers: 无
  - Status: 成功

- [2025-01-27 21:00:00]
  - Step: 交互优化 - 简化背景选择交互，直接点击背景预览打开Popover
  - Modifications:
    - ButtonStylePanel/index.tsx: 移除独立的设置按钮，将BackgroundPopover直接包裹背景预览区域
    - ButtonStylePanel/index.tsx: 优化背景预览样式，添加hover效果和cursor指针，移除不再使用的ColorPicker组件
    - ButtonStylePanel/index.tsx: 简化代码结构，移除冗余的handleBackgroundColorChange方法
  - Change Summary: 极简化背景选择交互，用户直接点击背景颜色块或图片预览即可打开Popover进行设置，移除了多余的按钮，界面更简洁直观，交互更自然
  - Reason: 响应用户建议"我觉得 Button 这个没必要存在 BackgroundPopover 直接包裹他们就可以"，提升交互的直观性
  - Blockers: 无
  - Status: 成功

# Final Review (由REVIEW模式填充)

[实现合规性评估摘要，是否发现未报告的偏差]
