const { merge } = require("webpack-merge");
const baseConfig = require("./webpack.base.js");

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
    port: 3000,
    client: {
      logging: "info", // 仅显示必要的日志信息
      overlay: true, // 将编译错误显示在浏览器屏幕上
    },
  },
  stats: "minimal", // 仅显示最重要的信息
});
