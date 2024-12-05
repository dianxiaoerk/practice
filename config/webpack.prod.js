const { merge } = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const ImageMinimizerPlugin = require('image-minimizer-webpack-plugin');
const os = require('os');
const glob = require('glob');
const { PurgeCSSPlugin } = require('purgecss-webpack-plugin');
const path = require('path');

const isAnalyze = process.argv.includes('--analyze'); // 检查是否传入 --analyze 参数

module.exports = merge(baseConfig, {
  mode: 'production',
  output: {
    filename: 'js/[name].[contenthash:8].js', // 添加 contenthash
    chunkFilename: 'js/[name].[contenthash:8].chunk.js', // 添加 contenthash
    assetModuleFilename: 'static/[ext]/[name].[hash:8][ext][query]', // 添加 hash
    clean: true, // 在生成文件之前清空 output 目录
    crossOriginLoading: 'anonymous', // 添加跨域加载支持
  },
  stats: {
    assets: true, // 显示资源信息
    entrypoints: true, // 显示入口点信息
    modules: false, // 不显示模块信息（减少输出）
    hash: false, // 不显示构建哈希
    timings: true, // 显示构建耗时
    chunks: false, // 不显示 chunks 信息
    colors: true, // 添加颜色
  },
  devtool: false, // 生产环境不需要 source map，提高性能
  cache: false, // 生产环境关闭缓存
  optimization: {
    moduleIds: 'deterministic', // 确保模块 ID 在构建之间保持稳定
    chunkIds: 'deterministic', // 确保 chunk ID 在构建之间保持稳定
    minimize: true, // 开启代码压缩
    minimizer: [
      new TerserPlugin({
        parallel: true, // 使用多进程并行运行提高构建速度
        terserOptions: {
          compress: {
            drop_console: true, // 移除 console
            drop_debugger: true, // 移除 debugger
            pure_funcs: ['console.log', 'console.info'], // 移除指定的函数调用
          },
          format: {
            comments: false, // 移除注释
          },
          ecma: 5, // 确保兼容旧浏览器
          safari10: true, // 解决 Safari 10 的兼容性问题
        },
        extractComments: false, // 不将注释提取到单独的文件
      }),
      new CssMinimizerPlugin({
        parallel: true, // 启用多进程提高构建速度
        minimizerOptions: {
          preset: [
            'default',
            {
              discardComments: { removeAll: true }, // 移除所有注释
              normalizeWhitespace: true, // 压缩空白
            },
          ],
        },
      }),
      new ImageMinimizerPlugin({
        minimizer: [
          {
            implementation: ImageMinimizerPlugin.sharpMinify,
            options: {
              encodeOptions: {
                jpeg: {
                  quality: 75,
                  progressive: true,
                },
                png: {
                  quality: 75,
                  progressive: true,
                },
                webp: {
                  quality: 75,
                },
              },
            },
          },
          {
            implementation: ImageMinimizerPlugin.svgoMinify,
            options: {
              encodeOptions: {
                multipass: true,
                plugins: [
                  {
                    name: 'preset-default',
                    params: {
                      overrides: {
                        removeViewBox: false, // 保留 viewBox
                        removeUnknownsAndDefaults: false, // 保留未知元素和默认值
                        removeUselessStrokeAndFill: false, // 保留看似无用的 stroke 和 fill
                        cleanupIDs: false, // 不清理 ID
                        minifyStyles: false, // 不压缩样式
                        inlineStyles: false, // 不内联样式
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
      }),
    ],
    splitChunks: {
      chunks: 'all', // 对所有类型的 chunk 都进行分包
      minSize: 20000, // 生成 chunk 的最小体积（bytes）
      minRemainingSize: 0,
      minChunks: 1, // 拆分前必须共享模块的最小 chunks 数
      maxAsyncRequests: 30, // 按需加载时的最大并行请求数
      maxInitialRequests: 30, // 入口点的最大并行请求数
      enforceSizeThreshold: 50000, // 强制执行拆分的体积阈值
      cacheGroups: {
        defaultVendors: {
          test: /[\\/]node_modules[\\/]/, // 提取 node_modules 中的模块
          priority: -10, // 优先级
          reuseExistingChunk: true, // 重用已存在的 chunk
          name(module) {
            // 获取包名并进行安全处理
            const packageName = module.context ? module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)?.[1] || 'vendors' : 'vendors';

            // 处理 @scope/package 形式的包名
            return `vendor.${packageName.replace('@', '').replace(/[\\/]/, '.')}`;
          },
        },
        default: {
          minChunks: 2, // 至少被两个 chunk 引用
          priority: -20,
          reuseExistingChunk: true, // 重用已存在的 chunk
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
    ],
  },
  plugins: [
    ...(isAnalyze ? [new BundleAnalyzerPlugin()] : []), // 仅在分析模式下启用 bundle 分析
    new CompressionPlugin({
      test: /\.(js|css|html|svg)$/, // 需要压缩的文件类型
      algorithm: 'gzip', // 压缩算法
      threshold: 10240, // 只压缩大于 10KB 的资源
      minRatio: 0.8, // 只有压缩率小于这个值的资源才会被处理
    }),
    new PurgeCSSPlugin({
      paths: glob.sync(`${path.join(__dirname, '../src')}/**/*`, { nodir: true }),
      safelist: {
        standard: ['html', 'body'],
        deep: [/^ant-/], // 保留 antd 相关类名
        greedy: [/^rc-/], // 保留 rc 组件相关类名
      },
      blocklist: [],
      fontFace: true,
      keyframes: true,
      variables: true,
      rejected: false, // 不输出被删除的 CSS
      dynamicAttributes: ['data-theme'], // 如果使用了动态主题属性
      defaultExtractor: (content) => content.match(/[A-Za-z0-9-_/:]*[A-Za-z0-9-_/]+/g) || [], // 更高效的提取器
      only: ['**/*.css', '**/*.less'], // 只处理 css 和 less 文件
    }),
  ],
  //配置性能提示
  performance: {
    hints: 'warning', // 生产环境启用警告提示
    maxEntrypointSize: 800000, // 入口文件大小警告阈值（单位：字节）
    maxAssetSize: 500000, // 单个资源大小警告阈值（单位：字节）
  },
});
