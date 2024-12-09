module.exports = {
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{css,less,scss,sass}': ['prettier --write'],
  '*.{json,md}': ['prettier --write'],
  'src/locales/zh-CN.ts': ['npm run i18n:translate', 'git add src/locales/*'],
};
