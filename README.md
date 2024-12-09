# 项目相关

## node版本

node@20

## commit提交规范

• feat：新功能。
• fix：修复问题。
• docs：文档更新。
• style：代码格式化（无功能变更）。
• refactor：代码重构。
• test：添加或更新测试。
• chore：构建或工具变更。

## 国际化配置

项目使用 react-intl 进行国际化处理，并集成了百度翻译 API 进行自动翻译。

### 环境配置

1. 创建 `.env.local` 文件（如果没有则创建），添加以下敏感配置：

```bash
# 百度翻译API配置
# 在百度翻译开放平台申请：https://fanyi-api.baidu.com/
BAIDU_TRANSLATE_APP_ID=你的APP_ID
BAIDU_TRANSLATE_SECRET=你的密钥
```

注意：`.env.local` 文件包含敏感信息，不会被提交到代码仓库。

2. `.env` 文件包含其他通用配置（端口、默认设置等），会随代码一起提交。

### 添加新语言支持

1. 在 `src/constans/locale.ts` 中添加新语言配置：

```typescript
// 1. 在 LocaleEnum 中添加新语言
export enum LocaleEnum {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US',
  JA_JP = 'ja-JP',
  KO_KR = 'ko-KR',
  // 添加新语言，例如法语：
  FR_FR = 'fr-FR',
}

// 2. 在 LOCALE_CONFIG 中添加语言配置
export const LOCALE_CONFIG: Record<LocaleEnum, LocaleConfig> = {
  // ... 现有配置
  [LocaleEnum.FR_FR]: {
    name: 'Français', // 显示名称
    locale: LocaleEnum.FR_FR, // 语言代码
    messages: 'fr-FR', // 语言包文件名
    icon: '🇫🇷', // 可选：语言图标
    translateCode: 'fra', // 百度翻译API的语言代码
  },
};
```

2. 运行翻译命令生成新语言包：

```bash
npm run translate
```

这将自动：

- 读取中文语言包（zh-CN.ts）作为源文件
- 使用百度翻译API翻译所有文案
- 生成新语言的翻译文件（如 fr-FR.ts）

### 语言代码参考

百度翻译API支持的语言代码：

- 中文：zh
- 英语：en
- 日语：jp
- 韩语：kor
- 法语：fra
- 更多语言代码请参考：[百度翻译API文档](https://fanyi-api.baidu.com/doc/21)

### 注意事项

1. 确保 `.env` 文件中配置了正确的百度翻译 API 密钥
2. 翻译API有调用频率限制，脚本中已添加1秒延迟
3. 建议在添加新语言后人工审核翻译结果
4. 自动生成的语言文件位于 `src/locales/` 目录下
5. 所有语言配置都集中在 `src/constans/locale.ts` 中管理
