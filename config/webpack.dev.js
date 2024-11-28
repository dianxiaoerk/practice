const { merge } = require("webpack-merge");
const baseConfig = require("./webpack.base.js");
const { port, proxy } = require("./proxy"); // 引入端口和代理配置

module.exports = merge(baseConfig, {
  mode: "development",
  output: {
    filename: "js/[name].js",
    chunkFilename: "js/[name].chunk.js",
    assetModuleFilename: "static/[ext]/[name][ext][query]",
  },
  devtool: "eval-source-map",
  devServer: {
    static: { directory: "./dist" },
    open: true,
    hot: true,
    port,
    client: {
      logging: "info", // 仅显示必要的日志信息
      overlay: true, // 将编译错误显示在浏览器屏幕上
    },
    proxy,
  },
  stats: "minimal", // 仅显示最重要的信息
});
