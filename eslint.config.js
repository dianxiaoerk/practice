const tsParser = require('@typescript-eslint/parser');
const reactPlugin = require('eslint-plugin-react');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');

module.exports = [
  {
    ignores: [
      'node_modules/**', // 忽略 node_modules
      'dist/**', // 忽略打包目录
      'src/excluded/**/*.{ts,tsx}', // 忽略 src/excluded 下的 .ts 和 .tsx 文件
    ],
  },
  {
    files: ['src/**/*.{ts,tsx}'], // 仅作用于 src 目录下的 .ts 和 .tsx 文件
    languageOptions: {
      ecmaVersion: 2020, // 支持 ECMAScript 2020
      sourceType: 'module', // 使用 ES 模块
      parser: tsParser, // 使用 TypeScript 解析器
    },
    plugins: {
      react: reactPlugin, // React 插件
      '@typescript-eslint': tsPlugin, // TypeScript 插件
      prettier: prettierPlugin, // Prettier 插件
    },
    settings: {
      react: {
        version: 'detect', // 自动检测 React 版本
      },
    },
    rules: {
      ...prettierConfig.rules, // 显式扩展 Prettier 的规则
      'prettier/prettier': 'error', // 将 Prettier 的问题显示为 ESLint 错误
      'react/react-in-jsx-scope': 'off', // React 17+ 不需要 import React
      '@typescript-eslint/explicit-function-return-type': ['off'], // 强制显式返回类型
      '@typescript-eslint/no-unused-vars': ['warn'], // 警告未使用的变量
      'no-console': ['error', { allow: ['warn', 'error'] }], // 禁止 console，允许 warn 和 error
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'none', // 不检查函数参数
          argsIgnorePattern: '^_', // 忽略以下划线开头的参数（如 `_e`）
          varsIgnorePattern: '^_', // 忽略以下划线开头的变量
          caughtErrors: 'none', // 不检查 catch 语句的错误参数
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'antd',
              message: "Please import from '@antd'",
            },
          ],
        },
      ],
    },
  },
];
