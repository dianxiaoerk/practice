module.exports = {
  parser: "@typescript-eslint/parser",
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2020,
    sourceType: "module",
  },
  plugins: ["react", "@typescript-eslint"],
  settings: {
    react: {
      version: "detect",
    },
  },
  overrides: [
    {
      files: ["src/**/*.{ts,tsx}"], // 仅作用于 src 目录下的 .ts 和 .tsx 文件
      excludedFiles: ["src/excluded/**/*.{ts,tsx}"], // 排除 src/excluded 文件夹
      rules: {
        "react/react-in-jsx-scope": "off", // React 17+ 不需要 import React
        "@typescript-eslint/explicit-function-return-type": ["error"], // 强制显式返回类型
        "@typescript-eslint/no-unused-vars": ["warn"], // 警告未使用的变量
      },
    },
  ],
};
