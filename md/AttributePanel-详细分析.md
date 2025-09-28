# AttributePanel 详细分析

## 概述

`AttributePanel` 是 `easy-email-extensions` 中最核心的组件之一，负责管理邮件编辑器中选中元素的属性编辑功能。它提供了一个动态的、类型感知的属性编辑界面，支持富文本编辑、文本选择管理和实时属性更新。

## 核心架构

### 1. 主要组件结构

```
AttributePanel/
├── AttributePanel.tsx           # 主组件
├── components/
│   ├── attributes/             # 属性组件集合
│   ├── blocks/                 # 块类型配置组件
│   ├── provider/               # 上下文提供者
│   └── UI/                     # UI 组件
├── hooks/
│   └── useSelectionRange.ts    # 选择范围管理
└── utils/
    └── BlockAttributeConfigurationManager.ts  # 配置管理器
```

### 2. 核心工作流程

```mermaid
graph TD
    A[用户选中块元素] --> B[AttributePanel 渲染]
    B --> C[BlockAttributeConfigurationManager 获取配置组件]
    C --> D[渲染对应的属性配置界面]
    D --> E[用户修改属性]
    E --> F[React Final Form 捕获变更]
    F --> G[useBlock.change 更新状态]
    G --> H[编辑器重新渲染]
    H --> I[显示更新后的效果]
```

## 详细实现分析

### 1. 主组件 AttributePanel.tsx

#### 1.1 核心逻辑

```typescript
export function AttributePanel() {
  const { values, focusBlock } = useBlock();
  const { initialized } = useEditorContext();
  const { focusIdx } = useFocusIdx();

  // 根据选中块类型获取对应的配置组件
  const Com = focusBlock && BlockAttributeConfigurationManager.get(focusBlock.type);

  const shadowRoot = getShadowRoot();

  if (!initialized) return null;

  return (
    <SelectionRangeProvider>
      <PresetColorsProvider>
        {/* 动态渲染属性配置组件 */}
        {Com ? <Com key={focusIdx} /> : <div>No matching components</div>}

        {/* 富文本编辑器 */}
        <div style={{ position: 'absolute' }}>
          <RichTextField idx={focusIdx} />
        </div>

        {/* 表格操作工具 */}
        <TableOperation />

        {/* Shadow DOM 样式注入 */}
        {shadowRoot &&
          ReactDOM.createPortal(<style>{/* 编辑器样式 */}</style>, shadowRoot)}
      </PresetColorsProvider>
    </SelectionRangeProvider>
  );
}
```

#### 1.2 关键特性

1. **动态组件加载**: 根据 `focusBlock.type` 动态加载对应的属性配置组件
2. **上下文管理**: 提供选择范围和预设颜色的上下文
3. **富文本支持**: 集成 `RichTextField` 支持富文本编辑
4. **样式隔离**: 使用 Shadow DOM 隔离编辑器样式

### 2. 配置管理器 BlockAttributeConfigurationManager

#### 2.1 设计模式

采用**注册表模式**管理块类型与配置组件的映射关系：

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
  public static get<T extends ObjectComponent>(name: keyof T): () => JSX.Element | null {
    return this.map[name];
  }

  // 获取所有配置映射
  public static getMap() {
    return this.map;
  }
}
```

#### 2.2 扩展机制

支持运行时动态添加自定义配置组件：

```typescript
// 自定义配置组件
const CustomTextConfig = () => {
  return (
    <AttributesPanelWrapper>
      <Color />
      <FontSize />
      <FontWeight />
    </AttributesPanelWrapper>
  );
};

// 注册自定义组件
BlockAttributeConfigurationManager.add({
  'custom-text': CustomTextConfig,
});
```

### 3. 文本选择管理系统

#### 3.1 SelectionRangeProvider

提供全局的文本选择范围管理：

```typescript
export const SelectionRangeProvider: React.FC = ({ children }) => {
  const [selectionRange, setSelectionRange] = useState<Range | null>(null);

  useEffect(() => {
    const onSelectionChange = () => {
      try {
        // 获取 Shadow DOM 中的选择范围
        const range = (getShadowRoot() as any).getSelection().getRangeAt(0);
        if (range) {
          const toolbar = getShadowRoot().getElementById(RICH_TEXT_TOOL_BAR);
          // 避免工具栏选择干扰
          if (toolbar && toolbar.contains(range.commonAncestorContainer)) return;
          setSelectionRange(range);
        }
      } catch (error) {}
    };

    document.addEventListener('selectionchange', onSelectionChange);
    return () => document.removeEventListener('selectionchange', onSelectionChange);
  }, []);

  return (
    <SelectionRangeContext.Provider value={{ selectionRange, setSelectionRange }}>
      {children}
    </SelectionRangeContext.Provider>
  );
};
```

#### 3.2 useSelectionRange Hook

提供选择范围操作的便捷接口：

```typescript
export function useSelectionRange() {
  const { selectionRange, setSelectionRange } = useContext(SelectionRangeContext);

  // 恢复选择范围
  const restoreRange = useCallback((range: Range) => {
    const selection = (getShadowRoot() as any).getSelection();
    selection.removeAllRanges();
    const newRange = document.createRange();
    newRange.setStart(range.startContainer, range.startOffset);
    newRange.setEnd(range.endContainer, range.endOffset);
    selection.addRange(newRange);
  }, []);

  // 按元素设置选择范围
  const setRangeByElement = useCallback(
    (element: ChildNode) => {
      const selection = (getShadowRoot() as any).getSelection();
      selection.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNode(element);
      setSelectionRange(newRange);
      selection.addRange(newRange);
    },
    [setSelectionRange],
  );

  return {
    selectionRange,
    setSelectionRange,
    restoreRange,
    setRangeByElement,
  };
}
```

### 4. 富文本编辑系统

#### 4.1 RichTextField 组件

负责处理可编辑内容的字段管理：

```typescript
export const RichTextField = props => {
  const [contentEditableName, setContentEditableName] = useState('');
  const [contentEditableType, setContentEditableType] = useState<string | null>(
    CONTENT_EDITABLE_CLASS_NAME,
  );

  // 监听编辑器点击事件
  useEffect(() => {
    const root = getShadowRoot();
    if (!root) return;

    const onClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const activeElement = getShadowRoot().activeElement;

      if (!activeElement) {
        setContentEditableName('');
      } else {
        // 获取可编辑元素的索引和类型
        const idxName = activeElement.getAttribute(DATA_CONTENT_EDITABLE_IDX);
        const type = activeElement.getAttribute(DATA_CONTENT_EDITABLE_TYPE);
        setContentEditableType(type);
        setContentEditableName(idxName || '');
      }
    };

    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  if (!contentEditableName) return null;

  return (
    <Field
      name={contentEditableName}
      parse={v => v}
    >
      {({ input }) => (
        <FieldWrapper
          {...props}
          contentEditableType={contentEditableType}
          input={input}
        />
      )}
    </Field>
  );
};
```

#### 4.2 富文本工具栏

`RichTextToolBar` 提供格式化工具：

```typescript
function FieldWrapper({ input, contentEditableType, ...rest }) {
  const { mergeTagGenerate, enabledMergeTagsBadge } = useEditorProps();

  // 防抖处理变更
  const debounceCallbackChange = useCallback(
    debounce(val => {
      if (enabledMergeTagsBadge) {
        input.onChange(MergeTagBadge.revert(val, mergeTagGenerate));
      } else {
        input.onChange(val);
      }
      input.onBlur();
    }, 200),
    [input],
  );

  return (
    <>
      {/* 富文本类型显示工具栏 */}
      {contentEditableType === ContentEditableType.RichText && (
        <RichTextToolBar onChange={debounceCallbackChange} />
      )}
      <InlineText
        {...rest}
        onChange={debounceCallbackChange}
      />
    </>
  );
}
```

## 富文本工具栏详细分析

### 1. 工具栏架构

#### 1.1 主要组件

```typescript
export function Tools({ onChange }: ToolsProps) {
  const { mergeTags, enabledMergeTagsBadge, toolbar } = useEditorProps();
  const { focusBlockNode } = useFocusBlockLayout();
  const { selectionRange, restoreRange, setRangeByElement } = useSelectionRange();

  // 执行格式化命令
  const execCommand = useCallback(
    (cmd: string, val?: any) => {
      if (!selectionRange) {
        console.error('No selectionRange');
        return;
      }

      // 验证选择范围是否在当前聚焦块内
      if (!focusBlockNode?.contains(selectionRange?.commonAncestorContainer)) {
        console.error('Not commonAncestorContainer');
        return;
      }

      // 恢复选择范围
      restoreRange(selectionRange);

      // 执行不同的格式化命令
      if (cmd === 'createLink') {
        // 链接处理逻辑
        handleLinkCommand(val);
      } else if (cmd === 'insertHTML') {
        // HTML 插入逻辑
        handleInsertHTML(val);
      } else if (cmd === 'foreColor') {
        // 文字颜色处理
        handleForeColor(val);
      } else {
        // 通用命令处理
        document.execCommand(cmd, false, val);
      }

      // 更新内容
      const contenteditableElement = getShadowRoot().activeElement;
      if (contenteditableElement?.getAttribute('contenteditable') === 'true') {
        const html = contenteditableElement.innerHTML || '';
        onChange(html);
      }
    },
    [selectionRange, focusBlockNode, restoreRange, onChange],
  );
}
```

#### 1.2 格式化命令处理

##### 文字颜色设置

```typescript
const handleForeColor = (color: string) => {
  document.execCommand('foreColor', false, color);

  // 处理链接颜色继承
  let linkNode: HTMLAnchorElement | null = getLinkNode(selectionRange);
  if (linkNode) {
    linkNode.style.color = 'inherit';
  }
};
```

##### 链接创建

```typescript
const handleLinkCommand = (linkData: LinkParams) => {
  const target = linkData.blank ? '_blank' : '';
  const uuid = (+new Date()).toString();

  let link: HTMLAnchorElement;
  if (linkData.linkNode) {
    link = linkData.linkNode;
  } else {
    document.execCommand('createLink', false, uuid);
    link = getShadowRoot().querySelector(`a[href="${uuid}"]`)!;
  }

  if (target) {
    link.setAttribute('target', target);
  }
  link.style.color = 'inherit';
  link.setAttribute('href', linkData.link.trim());
};
```

##### HTML 内容插入

```typescript
const handleInsertHTML = (content: string) => {
  let newContent = content;
  const uuid = (+new Date()).toString();

  if (enabledMergeTagsBadge) {
    newContent = MergeTagBadge.transform(content, uuid);
  }

  document.execCommand('insertHTML', false, newContent);

  const insertedElement = getShadowRoot().getElementById(uuid);
  if (insertedElement) {
    insertedElement.focus();
    setRangeByElement(insertedElement);
  }
};
```

### 2. 具体工具实现

#### 2.1 文字格式化工具

##### Bold (粗体)

```typescript
export function Bold({ onChange, currentRange }: LinkProps) {
  const { setRangeByElement } = useSelectionRange();

  // 检查当前选择是否已经是粗体
  const node = useMemo(() => {
    return getBoldNode(currentRange?.commonAncestorContainer);
  }, [currentRange]);

  const onClick = useCallback(() => {
    if (node) {
      setRangeByElement(node);
    }
    onChange(); // 触发 execCommand('bold')
  }, [node, onChange, setRangeByElement]);

  return (
    <ToolItem
      title='Bold'
      isActive={Boolean(node)}
      icon={<IconFont iconName='icon-bold' />}
      onClick={onClick}
    />
  );
}

// 检查节点是否为粗体
function getBoldNode(node: Node | null | undefined): Element | null {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return null;
  const element = node as Element;
  if (element.tagName === 'B' || element.tagName === 'STRONG') return element;
  return getBoldNode(node.parentNode);
}
```

##### 颜色选择器

```typescript
export function IconFontColor({ selectionRange, execCommand, getPopoverMountNode }) {
  // 获取当前选择文本的颜色
  const color = useMemo(() => {
    if (!selectionRange) return undefined;

    if (selectionRange.commonAncestorContainer instanceof HTMLElement) {
      return getComputedStyle(selectionRange.commonAncestorContainer).color;
    } else if (selectionRange.commonAncestorContainer.parentNode instanceof HTMLElement) {
      return getComputedStyle(selectionRange.commonAncestorContainer.parentNode).color;
    }

    return undefined;
  }, [selectionRange]);

  return (
    <ColorPicker
      label=''
      position='tl'
      onChange={color => execCommand('foreColor', color)}
      getPopupContainer={getPopoverMountNode}
      showInput={false}
    >
      <ToolItem
        icon={
          <div style={{ position: 'relative' }}>
            <IconFont iconName='icon-font-color' />
            <div
              style={{
                borderBottom: `2px solid ${color}`,
                position: 'absolute',
                width: '130%',
                left: '-15%',
                top: 16,
              }}
            />
          </div>
        }
        title='Text color'
      />
    </ColorPicker>
  );
}
```

## 属性组件系统

### 1. 基础属性组件

#### 1.1 颜色属性

```typescript
export function Color({ title = 'Color' }: { title?: string }) {
  const { focusIdx } = useFocusIdx();

  return (
    <ColorPickerField
      label={title}
      name={`${focusIdx}.attributes.color`}
    />
  );
}
```

#### 1.2 字体大小属性

```typescript
export function FontSize() {
  const { focusIdx } = useFocusIdx();

  return (
    <InputWithUnitField
      label='Font size (px)'
      name={`${focusIdx}.attributes.font-size`}
      config={pixelAdapter}
      autoComplete='off'
    />
  );
}
```

#### 1.3 复杂属性 - Padding

```typescript
export function Padding({
  title = 'Padding',
  attributeName = 'padding',
  name,
  showResetAll,
}) {
  const { focusBlock, change, values } = useBlock();
  const { focusIdx } = useFocusIdx();

  // 解析 padding 值
  const paddingFormValues = useMemo(() => {
    const paddingList = paddingValue?.split(' ');
    return {
      top: paddingList?.[0] || '',
      right: paddingList?.[1] || '',
      bottom: paddingList?.[2] || '',
      left: paddingList?.[3] || '',
    };
  }, [paddingValue]);

  // 更新 padding 值
  const onChangePadding = useCallback(
    (val: string) => {
      if (name) {
        change(name, val);
      } else {
        change(`${focusIdx}.attributes[${attributeName}]`, val);
      }
    },
    [name, change, focusIdx, attributeName],
  );

  return (
    <Form
      initialValues={paddingFormValues}
      onSubmit={() => {}}
    >
      {() => (
        <Grid.Row gutter={5}>
          <Grid.Col span={6}>
            <InputWithUnitField
              label='Top'
              name='top'
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <InputWithUnitField
              label='Right'
              name='right'
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <InputWithUnitField
              label='Bottom'
              name='bottom'
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <InputWithUnitField
              label='Left'
              name='left'
            />
          </Grid.Col>
        </Grid.Row>
      )}
      <PaddingChangeWrapper onChange={onChangePadding} />
    </Form>
  );
}
```

### 2. 块类型配置组件

#### 2.1 文本块配置

```typescript
export function Text() {
  const [visible, setVisible] = useState(false);

  return (
    <AttributesPanelWrapper
      extra={
        <Tooltip content='Html mode'>
          <Button
            onClick={() => setVisible(true)}
            icon={<IconFont iconName='icon-html' />}
          />
        </Tooltip>
      }
    >
      <CollapseWrapper defaultActiveKey={['0', '1', '2']}>
        {/* 尺寸配置 */}
        <Collapse.Item
          name='0'
          header='Dimension'
        >
          <Space direction='vertical'>
            <Height />
            <Padding showResetAll />
          </Space>
        </Collapse.Item>

        {/* 颜色配置 */}
        <Collapse.Item
          name='1'
          header='Color'
        >
          <Grid.Row>
            <Grid.Col span={11}>
              <Color />
            </Grid.Col>
            <Grid.Col
              offset={1}
              span={11}
            >
              <ContainerBackgroundColor title='Background color' />
            </Grid.Col>
          </Grid.Row>
        </Collapse.Item>

        {/* 排版配置 */}
        <Collapse.Item
          name='2'
          header='Typography'
        >
          <Space direction='vertical'>
            <Grid.Row>
              <Grid.Col span={11}>
                <FontFamily />
              </Grid.Col>
              <Grid.Col
                offset={1}
                span={11}
              >
                <FontSize />
              </Grid.Col>
            </Grid.Row>
            <Grid.Row>
              <Grid.Col span={11}>
                <LineHeight />
              </Grid.Col>
              <Grid.Col
                offset={1}
                span={11}
              >
                <LetterSpacing />
              </Grid.Col>
            </Grid.Row>
            <Grid.Row>
              <Grid.Col span={11}>
                <TextDecoration />
              </Grid.Col>
              <Grid.Col
                offset={1}
                span={11}
              >
                <FontWeight />
              </Grid.Col>
            </Grid.Row>
            <Align />
            <FontStyle />
          </Space>
        </Collapse.Item>

        {/* 额外配置 */}
        <Collapse.Item
          name='4'
          header='Extra'
        >
          <ClassName />
        </Collapse.Item>
      </CollapseWrapper>

      {/* HTML 编辑器 */}
      <HtmlEditor
        visible={visible}
        setVisible={setVisible}
      />
    </AttributesPanelWrapper>
  );
}
```

## API 调用流程详解

### 1. 选中文字属性设置流程

#### 步骤 1: 文本选择

```typescript
// 用户在编辑器中选择文本
// SelectionRangeProvider 监听 selectionchange 事件
const onSelectionChange = () => {
  const range = getShadowRoot().getSelection().getRangeAt(0);
  setSelectionRange(range);
};
```

#### 步骤 2: 工具栏激活

```typescript
// RichTextField 检测到可编辑内容被选中
// 显示 RichTextToolBar
{
  contentEditableType === ContentEditableType.RichText && (
    <RichTextToolBar onChange={debounceCallbackChange} />
  );
}
```

#### 步骤 3: 格式化命令执行

```typescript
// 用户点击格式化按钮（如粗体）
const onClick = () => {
  // 恢复选择范围
  restoreRange(selectionRange);

  // 执行浏览器原生命令
  document.execCommand('bold', false, null);

  // 获取更新后的 HTML
  const html = getShadowRoot().activeElement?.innerHTML || '';

  // 触发变更回调
  onChange(html);
};
```

#### 步骤 4: 状态更新

```typescript
// debounceCallbackChange 处理变更
const debounceCallbackChange = debounce((val) => {
  // 处理合并标签
  if (enabledMergeTagsBadge) {
    input.onChange(MergeTagBadge.revert(val, mergeTagGenerate));
  } else {
    input.onChange(val);
  }
  input.onBlur();
}, 200);
```

#### 步骤 5: 编辑器重新渲染

```typescript
// React Final Form 触发重新渲染
// 编辑器显示更新后的格式化文本
```

### 2. 属性面板设置流程

#### 步骤 1: 块选择

```typescript
// 用户选择邮件块
// useBlock 更新 focusBlock 和 focusIdx
const { focusBlock, focusIdx } = useBlock();
```

#### 步骤 2: 配置组件加载

```typescript
// AttributePanel 根据块类型加载配置组件
const Com = focusBlock && BlockAttributeConfigurationManager.get(focusBlock.type);
```

#### 步骤 3: 属性修改

```typescript
// 用户在属性面板修改值（如颜色）
<ColorPickerField
  label='Color'
  name={`${focusIdx}.attributes.color`}
/>
```

#### 步骤 4: 状态同步

```typescript
// React Final Form 自动处理字段变更
// 通过 name 属性更新对应的数据路径
// 例如: "content.children[0].attributes.color"
```

#### 步骤 5: 视图更新

```typescript
// useBlock 的 values 更新
// 编辑器重新渲染，显示新的属性效果
```

## 性能优化策略

### 1. 防抖处理

```typescript
// 属性变更防抖，避免频繁更新
const debounceCallbackChange = useCallback(
  debounce((val) => {
    input.onChange(val);
    input.onBlur();
  }, 200),
  [input],
);
```

### 2. 选择性重新渲染

```typescript
// 使用 key 属性确保配置组件在焦点变化时重新渲染
<Com key={focusIdx} />
```

### 3. Context 优化

```typescript
// 使用 useMemo 优化 Context value
const value = useMemo(
  () => ({
    selectionRange,
    setSelectionRange,
  }),
  [selectionRange],
);
```

### 4. 懒加载

```typescript
// HTML 编辑器懒加载
const CodeMirrorEditor = React.lazy(() => import('../../../components/Form/CodemirrorEditor'));
```

## 扩展开发指南

### 1. 创建自定义属性组件

```typescript
// 1. 创建属性组件
export function CustomProperty() {
  const { focusIdx } = useFocusIdx();

  return (
    <InputWithUnitField
      label='Custom Property'
      name={`${focusIdx}.attributes.customProp`}
    />
  );
}

// 2. 创建块配置组件
export function CustomBlock() {
  return (
    <AttributesPanelWrapper>
      <CollapseWrapper>
        <Collapse.Item
          name='0'
          header='Custom Settings'
        >
          <CustomProperty />
        </Collapse.Item>
      </CollapseWrapper>
    </AttributesPanelWrapper>
  );
}

// 3. 注册配置组件
BlockAttributeConfigurationManager.add({
  'custom-block': CustomBlock,
});
```

### 2. 自定义富文本工具

```typescript
// 1. 创建自定义工具组件
export function CustomTool({ selectionRange, execCommand }) {
  const onClick = () => {
    execCommand('customCommand', 'customValue');
  };

  return (
    <ToolItem
      title='Custom Tool'
      icon={<IconFont iconName='icon-custom' />}
      onClick={onClick}
    />
  );
}

// 2. 在 Tools 组件中使用
const enabledTools = [...defaultTools, 'custom-tool'];
```

### 3. 自定义选择处理

```typescript
// 扩展 useSelectionRange Hook
export function useCustomSelectionRange() {
  const base = useSelectionRange();

  const customSelectAll = useCallback(() => {
    const editableElement = getShadowRoot().activeElement;
    if (editableElement) {
      const range = document.createRange();
      range.selectNodeContents(editableElement);
      base.setSelectionRange(range);
    }
  }, [base]);

  return {
    ...base,
    customSelectAll,
  };
}
```

## 总结

`AttributePanel` 是一个功能强大且高度可扩展的属性编辑系统，其核心特性包括：

1. **动态配置**: 基于块类型动态加载配置组件
2. **富文本支持**: 完整的富文本编辑和格式化功能
3. **选择管理**: 精确的文本选择范围管理
4. **实时同步**: 属性修改实时反映到编辑器
5. **扩展友好**: 支持自定义属性组件和工具

该系统通过精心设计的架构，提供了灵活、高效的属性编辑体验，是 easy-email 编辑器的核心竞争力之一。
