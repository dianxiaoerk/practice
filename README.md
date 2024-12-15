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

本项目使用 react-intl 和 antd 的国际化方案，支持动态切换语言。

### 当前支持的语言

- 简体中文 (zh-CN)
- 繁體中文 (zh-TW)
- English (en-US)
- 日本語 (ja-JP)
- 한국어 (ko-KR)

### 添加新语言

要添加新的语言支持，需要按以下步骤操作：

1. 在 `src/constants/locale.ts` 中的 `LocaleEnum` 添加新语言：

```typescript
export enum LocaleEnum {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US',
  JA_JP = 'ja-JP',
  KO_KR = 'ko-KR',
  // 添加新语言，例如法语：
  FR_FR = 'fr-FR',
}
```

2. 在 `src/constants/locale.ts` 中的 `LOCALE_CONFIG` 添加语言配置：

```typescript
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

3. 运行翻译命令生成新语言包：

```bash
npm run i18n:translate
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

1. 确保 `.env.local` 文件中配置了正确的百度翻译 API 密钥
2. 翻译API有调用频率限制，脚本中已添加1秒延迟
3. 建议在添加新语言后人工审核翻译结果
4. 自动生成的语言文件位于 `src/locales/` 目录下
5. 所有语言配置都集中在 `src/constants/locale.ts` 中管理
