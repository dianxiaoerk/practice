# Easy-Email-Extensions 功能架构分析

## 项目概述

`easy-email-extensions` 是 Easy Email 编辑器的扩展包，提供了完整的邮件编辑器 UI 组件和功能扩展。它基于 React 构建，与 `easy-email-core` 和 `easy-email-editor` 紧密集成。

## 核心架构

### 1. 包结构组织

```
src/
├── AttributePanel/          # 属性面板 - 核心功能模块
├── BlockLayer/             # 块级元素管理
├── components/             # 通用组件库
├── ConfigurationPanel/     # 配置面板
├── EditPanel/              # 编辑面板
├── InteractivePrompt/      # 交互提示
├── MergeTagBadgePrompt/    # 合并标签提示
├── ShortcutToolbar/        # 快捷工具栏
├── SimpleLayout/           # 简单布局
├── SourceCodePanel/        # 源代码面板
├── StandardLayout/         # 标准布局
└── utils/                  # 工具函数
```

### 2. 主要功能模块

#### 2.1 AttributePanel (属性面板)

**核心功能**: 管理选中元素的属性编辑

**主要特性**:

- 动态组件加载：根据选中块类型加载对应的属性配置组件
- 文本选择管理：支持富文本内容的选择和格式化
- 实时预览：属性修改实时反映到编辑器中
- 表单状态管理：使用 React Final Form 管理表单状态

**关键组件**:

- `BlockAttributeConfigurationManager`: 管理块类型与配置组件的映射
- `SelectionRangeProvider`: 提供文本选择范围的上下文
- `RichTextField`: 富文本字段组件

#### 2.2 EditPanel (编辑面板)

**核心功能**: 提供主要的编辑界面

**主要特性**:

- 块组件管理：提供可拖拽的块组件列表
- 配置抽屉：集成属性配置功能
- 响应式布局：支持不同屏幕尺寸

#### 2.3 ShortcutToolbar (快捷工具栏)

**核心功能**: 提供快速访问的工具和组件

**主要特性**:

- 块组件面板：分类展示可用的邮件组件
- 拖拽支持：支持拖拽添加组件
- 图片上传：集成图片处理功能

#### 2.4 SourceCodePanel (源代码面板)

**核心功能**: 显示和编辑 JSON/MJML 源码

**主要特性**:

- 双向同步：JSON 和 MJML 代码实时同步
- 语法高亮：提供代码编辑器功能
- 只读模式：支持只读模式配置

### 3. 组件系统

#### 3.1 表单组件 (`components/Form/`)

提供统一的表单控件：

- `ColorPickerField`: 颜色选择器
- `InputWithUnit`: 带单位的输入框
- `RichTextField`: 富文本编辑器
- `ImageUploader`: 图片上传组件
- `AutoComplete`: 自动完成输入框

#### 3.2 布局组件

- `StandardLayout`: 标准三栏布局（工具栏 + 编辑器 + 属性面板）
- `SimpleLayout`: 简化布局

#### 3.3 提供者组件 (`components/Providers/`)

- `ExtensionProvider`: 扩展功能的上下文提供者

## 技术实现细节

### 1. 状态管理

使用 React Final Form 进行表单状态管理：

```typescript
// 属性字段命名规范
const fieldName = `${focusIdx}.attributes.${attributeName}`;

// 例如：修改文本颜色
<ColorPickerField
  label='Color'
  name={`${focusIdx}.attributes.color`}
/>;
```

### 2. 事件处理机制

#### 2.1 属性变更流程

1. 用户在属性面板修改值
2. React Final Form 捕获变更
3. 通过 `useBlock` hook 的 `change` 方法更新状态
4. 编辑器重新渲染，显示更新后的效果

#### 2.2 选择管理

```typescript
// 文本选择范围管理
const { selectionRange, setSelectionRange, restoreRange } = useSelectionRange();

// 恢复选择范围
restoreRange(selectionRange);

// 执行格式化命令
document.execCommand('bold', false, null);
```

### 3. 插件架构

#### 3.1 块类型配置管理

```typescript
export class BlockAttributeConfigurationManager {
  private static map: ObjectComponent = { ...blocks };

  // 添加自定义配置组件
  public static add(componentMap: ObjectComponent) {
    Object.keys(componentMap).forEach((name) => {
      this.map[name] = componentMap[name];
    });
  }

  // 获取配置组件
  public static get<T extends ObjectComponent>(name: keyof T) {
    return this.map[name];
  }
}
```

#### 3.2 扩展点

- **自定义块组件**: 通过 `BlockAttributeConfigurationManager.add()` 添加
- **自定义工具**: 通过 `toolbar.tools` 配置
- **自定义主题**: 通过 CSS 变量和样式覆盖

### 4. 性能优化

#### 4.1 懒加载

```typescript
// 代码编辑器懒加载
const CodeMirrorEditor = React.lazy(() => import('../../../components/Form/CodemirrorEditor'));
```

#### 4.2 防抖处理

```typescript
// 属性变更防抖
const debounceCallbackChange = useCallback(
  debounce((val) => {
    input.onChange(val);
    input.onBlur();
  }, 200),
  [input],
);
```

#### 4.3 Shadow DOM 隔离

使用 Shadow DOM 隔离编辑器样式，避免样式冲突：

```typescript
const shadowRoot = getShadowRoot();
ReactDOM.createPortal(<style>{/* 编辑器样式 */}</style>, shadowRoot);
```

## API 接口

### 1. 主要 Hooks

#### `useBlock()`

```typescript
const {
  values, // 当前表单值
  focusBlock, // 当前聚焦的块
  change, // 修改值的方法
  setValueByIdx, // 按索引设置值
} = useBlock();
```

#### `useFocusIdx()`

```typescript
const { focusIdx } = useFocusIdx(); // 当前聚焦块的索引
```

#### `useSelectionRange()`

```typescript
const {
  selectionRange, // 当前选择范围
  setSelectionRange, // 设置选择范围
  restoreRange, // 恢复选择范围
  setRangeByElement, // 按元素设置范围
} = useSelectionRange();
```

### 2. 配置接口

#### ExtensionProps

```typescript
interface ExtensionProps {
  categories: Array<{
    label: string;
    active?: boolean;
    blocks: Array<{
      type: string;
      payload?: any;
      title?: string;
    }>;
    displayType?: 'grid' | 'column' | 'widget' | 'custom';
  }>;
  showSourceCode?: boolean;
  jsonReadOnly?: boolean;
  mjmlReadOnly?: boolean;
  compact?: boolean;
  showBlockLayer?: boolean;
}
```

## 使用示例

### 1. 基本集成

```typescript
import { StandardLayout } from 'easy-email-extensions';
import 'easy-email-extensions/lib/style.css';

const categories = [
  {
    label: 'Content',
    active: true,
    blocks: [
      { type: AdvancedType.TEXT },
      { type: AdvancedType.IMAGE },
      { type: AdvancedType.BUTTON },
    ],
  },
];

function App() {
  return (
    <EmailEditorProvider>
      <StandardLayout
        categories={categories}
        showSourceCode={true}
      >
        <EmailEditor />
      </StandardLayout>
    </EmailEditorProvider>
  );
}
```

### 2. 自定义属性组件

```typescript
// 自定义属性组件
function CustomTextPanel() {
  const { focusIdx } = useFocusIdx();

  return (
    <AttributesPanelWrapper>
      <ColorPickerField
        label='Text Color'
        name={`${focusIdx}.attributes.color`}
      />
      <InputWithUnitField
        label='Font Size'
        name={`${focusIdx}.attributes.font-size`}
      />
    </AttributesPanelWrapper>
  );
}

// 注册自定义组件
BlockAttributeConfigurationManager.add({
  'custom-text': CustomTextPanel,
});
```

### 3. 自定义工具栏

```typescript
const editorProps = {
  toolbar: {
    tools: [AvailableTools.BOLD, AvailableTools.ITALIC, AvailableTools.FONT_COLOR, AvailableTools.BACKGROUND_COLOR],
  },
};
```

## 扩展开发指南

### 1. 创建自定义块类型

1. 定义块数据结构
2. 创建属性配置组件
3. 注册到 `BlockAttributeConfigurationManager`
4. 添加到块分类中

### 2. 自定义表单控件

继承现有表单组件或创建新的表单控件：

```typescript
function CustomField({ name, label }) {
  return (
    <Field name={name}>
      {({ input, meta }) => (
        <div>
          <label>{label}</label>
          <input {...input} />
          {meta.error && <span>{meta.error}</span>}
        </div>
      )}
    </Field>
  );
}
```

### 3. 主题定制

通过 CSS 变量定制主题：

```css
:root {
  --color-primary: #1890ff;
  --color-success: #52c41a;
  --color-warning: #faad14;
  --color-error: #f5222d;
}
```

## 总结

`easy-email-extensions` 提供了一个完整、可扩展的邮件编辑器 UI 框架。其核心优势包括：

1. **模块化架构**: 清晰的功能模块划分，易于维护和扩展
2. **组件化设计**: 丰富的可复用组件库
3. **灵活的配置**: 支持多种配置选项和自定义扩展
4. **性能优化**: 懒加载、防抖、Shadow DOM 等优化技术
5. **类型安全**: 完整的 TypeScript 类型定义

该架构为开发者提供了强大的基础设施，可以快速构建功能丰富的邮件编辑器应用。
