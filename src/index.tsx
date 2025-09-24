import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/styles/global.less';
import Router from '@/routes';
import { RootProvider } from './providers';

// 添加 Webpack 热模块替换（HMR）的类型声明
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
  // <React.StrictMode>
  <RootProvider>
    <Router />
  </RootProvider>,
  // </React.StrictMode>,
);

// 启用 Webpack 热模块替换（HMR）
if (module.hot) {
  module.hot.accept();
}
