const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const path = require('path');
const proxy = require('./proxy'); // 引入端口和代理配置

const publicPath = process.env.PUBLIC_PATH || '/';
const port = process.env.PORT;

module.exports = merge(baseConfig, {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map', // 更快的构建，只映射到行
  devServer: {
    historyApiFallback: true,
    static: {
      directory: path.resolve(__dirname, '../dist'),
      watch: true, // 监听文件变化
    },
    open: false, // 禁用自动打开浏览器
    hot: 'only',
    port,
    client: {
      logging: 'warn', // 只显示警告和错误
      overlay: {
        errors: true,
        warnings: false, // 只显示错误，不显示警告
      },
    },
    proxy,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  cache: {
    type: 'filesystem',
    buildDependencies: {
      tsconfig: [path.resolve(__dirname, '../tsconfig.json')],
    },
    cacheDirectory: path.resolve(__dirname, '../node_modules/.cache/webpack-dev'),
    name: 'development-cache', // 指定缓存名称
  },
});
