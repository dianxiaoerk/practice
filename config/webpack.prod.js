const { merge } = require("webpack-merge");
const baseConfig = require("./webpack.base.js");
const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const CompressionPlugin = require("compression-webpack-plugin");
const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");

module.exports = merge(baseConfig, {
  mode: "production",
  devtool: "source-map", // 生成 source map，便于调试
  optimization: {
    minimize: true, // 开启代码压缩
    minimizer: [
      new TerserPlugin({
        parallel: true, // 开启多线程
        terserOptions: {
          compress: {
            drop_console: true, // 移除 console 语句
            drop_debugger: true, // 移除 debugger
          },
          ecma: 5, // 确保兼容旧浏览器的 ECMAScript 5
          safari10: true, // 解决 Safari 10 的兼容性问题
        },
      }),
      new CssMinimizerPlugin(), // 压缩 CSS
    ],
    splitChunks: {
      chunks: "all", // 将第三方库分离
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: "vendors",
          chunks: "all",
        },
      },
    },
    runtimeChunk: "single", // 提取 runtime，减少入口文件体积
  },
  plugins: [
    new CompressionPlugin({
      // 生成 .gz 文件（可选）
      algorithm: "gzip",
      test: /\.(js|css)$/,
      threshold: 10240, // 文件大小大于 10KB 时启用压缩
      minRatio: 0.8,
    }),
    new BundleAnalyzerPlugin({
      // 打包体积分析（可选）
      analyzerMode: "static",
      openAnalyzer: false,
    }),
  ],
  cache: {
    type: "filesystem", // 开启文件缓存，加速构建
  },
});
