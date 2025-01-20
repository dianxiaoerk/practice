// 导入必要的解析器和插件
const tsParser = require('@typescript-eslint/parser');
const reactPlugin = require('eslint-plugin-react');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');
const globals = require('globals');

module.exports = [
  // 全局忽略配置
  {
    ignores: [
      'node_modules/**', // 忽略 node_modules 目录
      'dist/**', // 忽略构建输出目录
      'src/excluded/**/*.{ts,tsx}', // 忽略特定源码目录
      '.history/**',
    ],
  },
  // TypeScript 和 React 文件的配置
  {
    files: ['src/**/*.{ts,tsx}'], // 匹配所有 TypeScript 和 TSX 文件
    languageOptions: {
      ecmaVersion: 2020, // 使用 ES2020 特性
      sourceType: 'module', // 使用 ES 模块
      parser: tsParser, // 使用 TypeScript 解析器
      parserOptions: {
        ecmaFeatures: {
          jsx: true, // 启用 JSX
        },
      },
      globals: {
        ...globals.browser, // 浏览器全局变量
        ...globals.node, // Node.js 全局变量
        ...globals.es2020, // ES2020 全局变量
      },
    },
    // 配置使用的插件
    plugins: {
      react: reactPlugin, // React 相关规则
      '@typescript-eslint': tsPlugin, // TypeScript 相关规则
      prettier: prettierPlugin, // Prettier 格式化规则
    },
    // React 相关设置
    settings: {
      react: {
        version: 'detect', // 自动检测 React 版本
      },
    },
    // ESLint 规则配置
    rules: {
      ...prettierConfig.rules, // 继承 Prettier 配置
      'prettier/prettier': 'error', // 违反 Prettier 规则时报错
      'react/react-in-jsx-scope': 'off', // 关闭强制引入 React 的规则（React 17+ 不需要）
      '@typescript-eslint/explicit-function-return-type': ['off'], // 关闭函数必须显式声明返回类型的规则
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          vars: 'all', // 检查所有变量
          // args: 'after-used', // 检查在使用的参数之后的未使用参数
          // ignoreRestSiblings: true, // 忽略剩余参数
          // argsIgnorePattern: '^_', // 忽略以下划线开头的参数
          // varsIgnorePattern: '^_', // 忽略以下划线开头的变量
          // caughtErrors: 'all', // 检查 catch 语句的错误参数
          // destructuredArrayIgnorePattern: '^_', // 忽略解构数组中以下划线开头的
        },
      ],
      'no-console': [
        'error',
        { allow: ['warn', 'error'] }, // 只允许使用 console.warn 和 console.error
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'antd',
              message: "Please import from '@antd'", // 禁止直接从 antd 导入，需要使用别名
            },
          ],
        },
      ],
      // 禁止定义未使用的变量
      'no-unused-vars': 'off', // 关闭 ESLint 的检查，使用 @typescript-eslint 的规则
      // 禁止定义后未使用的变量
      '@typescript-eslint/no-unused-expressions': [
        'error',
        {
          allowShortCircuit: true, // 允许短路运算
          allowTernary: true, // 允许三元运算
          allowTaggedTemplates: true, // 允许标签模板
        },
      ],
      // 关闭所有代码路径必须返回值的检查
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-misused-promises': 'off',
      '@typescript-eslint/return-await': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
];
