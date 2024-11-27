const { merge } = require("webpack-merge");
const webpack = require("webpack");
const baseConfig = require("./webpack.base.js");

module.exports = merge(baseConfig, {
  mode: "development",
  devtool: "eval-cheap-module-source-map", // 更快速的 Source Map
  devServer: {
    static: {
      directory: "./dist",
    },
    open: true,
    hot: true, // 启用热模块替换
    port: 3000,
    client: {
      logging: "info", // 仅显示必要的日志信息
      overlay: true, // 将编译错误显示在浏览器屏幕上
    },
  },
  plugins: [],
  stats: "minimal", // 仅显示最重要的信息
});
