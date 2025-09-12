# React邮件编辑器

基于 `react-email-editor` 构建的可视化邮件编辑器，支持 SendGrid 模板导入和二次编辑。

## 功能特性

- 🎨 **可视化编辑**: 基于 react-email-editor 的拖拽式邮件编辑器
- 📧 **SendGrid 集成**: 支持导入 SendGrid 模板进行二次编辑
- 💾 **导入导出**: 支持模板文件导入和 HTML/JSON 格式导出
- 🎯 **模块化设计**: 组件化架构，易于维护和扩展
- 🔧 **TypeScript**: 完整的类型定义，提供良好的开发体验
- 📱 **响应式**: 支持移动端和桌面端

## 目录结构

```
src/pages/react-email-editor/
├── index.tsx                    # 主页面组件
├── types.ts                     # TypeScript 类型定义
├── configs.ts                   # 编辑器配置文件
├── components/                  # 组件目录
│   ├── index.ts                # 组件统一导出
│   ├── EmailEditor/            # 邮件编辑器组件
│   │   ├── index.tsx
│   │   └── index.module.less
│   └── TemplateImporter/       # 模板导入组件
│       ├── index.tsx
│       └── index.module.less
└── hooks/                      # 自定义 Hooks
    └── useEmailEditor.ts       # 编辑器状态管理 Hook
```

## 使用方法

### 基本使用

```tsx
import ReactEmailEditorPage from '@/pages/react-email-editor';

// 在路由中使用
<Route path="/email-editor" component={ReactEmailEditorPage} />;
```

### 自定义配置

```tsx
import { EmailEditor } from '@/pages/react-email-editor/components';
import { DEFAULT_EDITOR_CONFIG } from '@/pages/react-email-editor/configs';

const customConfig = {
  ...DEFAULT_EDITOR_CONFIG,
  appearance: {
    theme: 'dark',
    panels: {
      tools: {
        dock: 'right',
      },
    },
  },
};

<EmailEditor config={customConfig} />;
```

### 使用 Hook

```tsx
import { useEmailEditor } from '@/pages/react-email-editor/hooks/useEmailEditor';

const MyComponent = () => {
  const { editorRef, design, html, importTemplate, exportTemplate, exportHtml, resetEditor, loading, error } = useEmailEditor();

  // 导入模板
  const handleImport = async (template) => {
    await importTemplate(template);
  };

  // 导出 HTML
  const handleExport = async () => {
    const htmlContent = await exportHtml();
    console.log(htmlContent);
  };

  return <EmailEditor ref={editorRef} />;
};
```

## SendGrid 模板格式

支持的 SendGrid 模板 JSON 格式：

```json
{
  "id": "template-id",
  "name": "模板名称",
  "subject": "邮件主题",
  "html_content": "<html>...</html>",
  "plain_content": "纯文本内容",
  "generation": "dynamic",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

## 配置选项

### 编辑器配置 (configs.ts)

- `DEFAULT_MERGE_TAGS`: 默认合并标签
- `EDITOR_TOOLS`: 工具栏配置
- `DEFAULT_EDITOR_CONFIG`: 默认编辑器配置
- `SENDGRID_CONFIG`: SendGrid 集成配置

### 工具函数

- `validateSendGridTemplate()`: 验证 SendGrid 模板格式
- `convertSendGridToDesign()`: 转换 SendGrid 模板为编辑器设计

## API 参考

### useEmailEditor Hook

| 属性           | 类型                      | 描述           |
| -------------- | ------------------------- | -------------- |
| editorRef      | RefObject                 | 编辑器实例引用 |
| design         | EmailEditorDesign \| null | 当前设计数据   |
| html           | string                    | 当前 HTML 内容 |
| importTemplate | Function                  | 导入模板方法   |
| exportTemplate | Function                  | 导出设计方法   |
| exportHtml     | Function                  | 导出 HTML 方法 |
| resetEditor    | Function                  | 重置编辑器方法 |
| loading        | boolean                   | 加载状态       |
| error          | string \| null            | 错误信息       |
| clearError     | Function                  | 清除错误方法   |

### EmailEditor 组件

| 属性         | 类型              | 默认值                | 描述           |
| ------------ | ----------------- | --------------------- | -------------- |
| config       | EmailEditorConfig | DEFAULT_EDITOR_CONFIG | 编辑器配置     |
| onDesignLoad | Function          | -                     | 设计加载回调   |
| onLoad       | Function          | -                     | 编辑器加载回调 |
| onReady      | Function          | -                     | 编辑器就绪回调 |
| minHeight    | number            | 600                   | 最小高度       |
| className    | string            | -                     | 自定义样式类   |

### TemplateImporter 组件

| 属性      | 类型     | 默认值 | 描述         |
| --------- | -------- | ------ | ------------ |
| onImport  | Function | -      | 导入回调函数 |
| loading   | boolean  | false  | 加载状态     |
| className | string   | -      | 自定义样式类 |

## 注意事项

1. 确保已安装 `react-email-editor` 依赖包
2. SendGrid 模板转换为编辑器格式时可能会丢失部分样式信息
3. 大型模板文件可能需要较长的加载时间
4. 建议在生产环境中对导入的模板进行安全性验证

## 扩展开发

### 添加自定义工具

```tsx
// 在 configs.ts 中添加自定义工具
export const CUSTOM_TOOLS = {
  myCustomTool: { enabled: true, position: 11 },
};
```

### 自定义模板转换

```tsx
// 扩展 convertSendGridToDesign 函数
export const customConvertTemplate = (template: CustomTemplate): EmailEditorDesign => {
  // 自定义转换逻辑
  return convertedDesign;
};
```

## 开发和测试

### 本地开发

```bash
# 启动开发服务器
npm run dev

# 访问邮件编辑器页面
http://localhost:3000/react-email-editor
```

### 构建项目

```bash
# 构建生产版本
npm run build
```

### 测试功能

1. **基础编辑**: 拖拽组件到编辑器中进行邮件设计
2. **模板导入**: 上传 SendGrid JSON 模板文件测试导入功能
3. **导出功能**: 测试 HTML 和设计文件的导出
4. **响应式**: 在不同屏幕尺寸下测试界面适配

## 故障排除

### 常见问题

1. **编辑器无法加载**: 检查 react-email-editor 依赖是否正确安装
2. **模板导入失败**: 确认 JSON 格式符合 SendGrid 模板规范
3. **样式问题**: 检查 CSS 模块是否正确加载
4. **TypeScript 错误**: 确认类型定义文件是否正确导入

### 调试建议

- 打开浏览器开发者工具查看控制台错误
- 检查网络请求是否正常
- 验证传入组件的 props 类型和值
- 查看 React DevTools 中的组件状态
