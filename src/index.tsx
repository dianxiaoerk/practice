import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/styles/global.less';
import Router from '@/routes';
import App from './App';

// 添加 Webpack 热模块替换（HMR）的类型声明
// 这是为了解决 TypeScript 不识别 module.hot 的类型问题
declare const module: {
  hot?: {
    accept(path?: string, callback?: () => void): void;
  };
};

// 获取根元素
const rootElement = document.getElementById('root') as HTMLElement;

// 创建 Root 并渲染
let root: ReactDOM.Root;
if (!(window as any).__ROOT__) {
  root = ReactDOM.createRoot(rootElement);
  (window as any).__ROOT__ = root;
} else {
  root = (window as any).__ROOT__;
}

root.render(
  <React.StrictMode>
    <App>
      <Router />
    </App>
  </React.StrictMode>,
);

// 启用 Webpack 热模块替换（HMR）
// 这段代码告诉 Webpack 在代码变更时接受更新
// 解决了以下问题：
// 1. 允许在开发过程中实时更新组件，而不需要刷新整个页面
// 2. 保持应用状态，提高开发效率
// 3. 解决了 "Ignored an update to unaccepted module" 的警告
if (module.hot) {
  module.hot.accept();
}
