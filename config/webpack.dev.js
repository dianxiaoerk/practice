const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const { port, proxy, publicPath } = require('./proxy'); // 引入端口和代理配置

module.exports = merge(baseConfig, {
  mode: 'development',
  devtool: 'eval-source-map',
  devServer: {
    historyApiFallback: true,
    static: { directory: './dist' },
    open: [publicPath],
    hot: 'only', // 只有热更新成功才刷新
    port,
    client: {
      logging: 'info', // 仅显示必要的日志信息
      overlay: true, // 将编译错误显示在浏览器屏幕上
    },
    proxy,
    // 添加 headers
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  stats: 'minimal', // 仅显示最重要的信息
  // 优化内存使用
  watchOptions: {
    ignored: /node_modules/,
    aggregateTimeout: 300,
    poll: 1000,
  },
  optimization: {
    removeAvailableModules: false,
    removeEmptyChunks: false,
    splitChunks: false,
  },
});
