import ReactDOM from 'react-dom/client'; // 注意：从 "react-dom/client" 导入
import '@/styles/global.less';
import Router from '@/routes';
import React from 'react';

// 获取根元素
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root container missing in index.html');
}

// 创建 Root 并渲染
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>,
);
