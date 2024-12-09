module.exports = {
  semi: true, // 使用分号
  trailingComma: 'all', // 尾随逗号
  singleQuote: true, // 使用单引号
  printWidth: 150, // 每行最大宽度
  tabWidth: 2, // 使用 2 个空格缩进
  useTabs: false, // 不使用制表符缩进
  overrides: [
    {
      files: ['src/locales/*.ts'], // 匹配 locales 目录下的所有 .ts 文件
      options: {
        printWidth: Infinity, // 设置无限宽度，实际上禁用了自动换行
        singleQuote: true,
        semi: true,
        proseWrap: 'never', // 禁用 markdown 文本换行
      },
    },
  ],
};
