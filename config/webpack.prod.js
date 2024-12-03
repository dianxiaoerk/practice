const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const os = require('os');

const isAnalyze = process.argv.includes('--analyze'); // 检查是否传入 --analyze 参数

module.exports = merge(baseConfig, {
  mode: 'production',
  stats: {
    assets: true, // 显示输出的资源
    entrypoints: true, // 显示入口点信息
    modules: false, // 不显示模块信息（可选，减少冗余）
    hash: false, // 不显示构建哈希（可选）
    timings: true, // 显示构建耗时
  },
  devtool: 'source-map', // 生成 source map，便于调试
  cache: {
    type: 'filesystem', // 生产环境使用文件缓存，开发使用内存缓存
    buildDependencies: {
      config: [__filename], // 缓存依赖配置
    },
  },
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
      chunks: 'all',
      minSize: 20000,
      minRemainingSize: 0,
      minChunks: 1,
      maxAsyncRequests: 30,
      maxInitialRequests: 30,
      enforceSizeThreshold: 50000,
      cacheGroups: {
        react: {
          test: /[\\/]node_modules[\\/](react|react-dom|react-intl)[\\/]/,
          name: 'react-vendors',
          chunks: 'all',
        },
        antd: {
          test: /[\\/]node_modules[\\/](antd)[\\/]/,
          name: 'antd-vendors',
          chunks: 'all',
        },
        lodash: {
          test: /[\\/]node_modules[\\/](lodash)[\\/]/,
          name: 'lodash-vendors',
          chunks: 'all',
        },
        // 添加新的分包规则
        styles: {
          name: 'styles',
          test: /\.(css|less)$/,
          chunks: 'all',
          enforce: true,
        },
        // 公共模块
        commons: {
          name: 'commons',
          minChunks: 2,
          priority: -20,
        },
        defaultVendors: {
          test: /[\\/]node_modules[\\/]/,
          name: (module) => {
            const match =
              module.context &&
              module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/);
            if (match && match[1]) {
              const packageName = match[1];
              return `npm.${packageName.replace('@', '')}`;
            }
            return 'npm.unknown'; // 提供默认值
          },
          chunks: 'all',
          priority: -10, // 优先级低于手动分组
        },
      },
    },
    runtimeChunk: 'single', // 提取 runtime，减少入口文件体积
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'thread-loader', // 生产模式启用多线程
            options: {
              workers: Math.max(2, os.cpus().length - 1), // 动态分配线程数
            },
          },
          {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true, // 即使有 thread-loader，仍然可以启用缓存
            },
          },
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/,
        type: 'asset/resource',
        exclude: /node_modules/,
        use: [
          {
            loader: 'image-webpack-loader',
            options: {
              mozjpeg: { progressive: true },
              optipng: { enabled: false },
              pngquant: { quality: [0.65, 0.9], speed: 4 },
              gifsicle: { interlaced: false },
              svgo: {
                plugins: [{ removeViewBox: false }, { cleanupIDs: true }],
              },
              webp: { quality: 75 }, // 转换为 WebP 格式
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new CompressionPlugin({
      // 生成 .gz 文件（可选）
      algorithm: 'gzip',
      test: /\.(js|css|html|svg)$/,
      threshold: 10240, // 文件大小大于 10KB 时启用压缩
      minRatio: 0.8,
    }),
    ...(isAnalyze
      ? [
          new BundleAnalyzerPlugin({
            analyzerMode: 'server',
            openAnalyzer: true,
            analyzerPort: 8888,
          }),
        ]
      : []),
  ],
  //配置性能提示
  performance: {
    hints: 'warning', // 生产环境启用警告提示
    maxEntrypointSize: 800000, // 入口文件大小警告阈值（单位：字节）
    maxAssetSize: 500000, // 单个资源大小警告阈值（单位：字节）
  },
});
