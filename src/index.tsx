import ReactDOM from 'react-dom/client'; // 注意：从 "react-dom/client" 导入
import App from './App';
import '@/styles/global.less';

// 获取根元素
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root container missing in index.html');
}

// 创建 Root 并渲染
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
