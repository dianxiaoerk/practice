const path = require('path');
const WebpackBar = require('webpackbar');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { DefinePlugin } = require('webpack');
const dotenv = require('dotenv');

// 加载默认的 .env 配置
dotenv.config();

// 获取环境变量
const isDEV = process.env.NODE_ENV === 'development';
const publicPath = process.env.PUBLIC_PATH || '/';

module.exports = {
  entry: './src/index.tsx', // 项目入口文件
  output: {
    path: path.resolve(__dirname, '../dist'), // 输出目录
    publicPath, // 静态资源路径基于根目录
  },
  resolve: {
    alias: {
      // 路径别名配置，方便导入
      '@': path.resolve(__dirname, '../src'),
      '@components': path.resolve(__dirname, '../src/components'),
      '@antd': path.resolve(__dirname, '../src/components/antd'),
      '@assets': path.resolve(__dirname, '../src/assets'),
      '@types': path.resolve(__dirname, '../src/types'),
    },
    extensions: ['.tsx', '.ts', '.js', '.jsx'], // 自动解析的扩展名
    modules: ['node_modules'], // 指定模块查找目录
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'thread-loader',
            options: {
              workers: require('os').cpus().length - 1, // 使用 CPU 核心数 - 1 个线程
              poolTimeout: isDEV ? Infinity : 2000, // 开发环境下保持工作进程活跃
            },
          },
          {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true,
              compact: !isDEV, // 生产环境开启压缩
            },
          },
        ],
      },
      {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        use: ['@svgr/webpack'],
      },
      {
        test: /\.svg$/i,
        issuer: { not: /\.[jt]sx?$/ },
        type: 'asset/resource',
      },
      {
        test: /\.css$/,
        use: [
          {
            loader: isDEV ? 'style-loader' : MiniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
            options: {
              importLoaders: 1,
              sourceMap: isDEV,
            },
          },
          {
            loader: 'postcss-loader',
            options: {
              sourceMap: isDEV,
            },
          },
        ].filter(Boolean),
      },
      {
        test: /\.less$/,
        use: [
          {
            loader: isDEV ? 'style-loader' : MiniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: isDEV ? '[path][name]__[local]' : '[local]__[hash:base64:5]',
                exportLocalsConvention: 'asIs',
              },
              importLoaders: 2,
              sourceMap: isDEV,
            },
          },
          {
            loader: 'postcss-loader',
            options: {
              sourceMap: isDEV,
            },
          },
          {
            loader: 'less-loader',
            options: {
              sourceMap: isDEV,
              lessOptions: {
                javascriptEnabled: true,
                math: 'always',
                globalVars: {
                  hack: `true; 
                    @import "${path.resolve(__dirname, '../src/styles/variables.less')}";
                    @import "~@/styles/common.less";
                  `,
                },
              },
            },
          },
        ].filter(Boolean),
      },
      {
        test: /\.(jpe?g|png|gif)$/i,
        type: 'asset', // 根据文件大小自动选择 inline 或 resource
        parser: {
          dataUrlCondition: {
            maxSize: 10 * 1024, // 10KB 以下使用 base64
          },
        },
        generator: {
          filename: 'static/img/[name].[hash:8][ext]',
        },
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource', // 字体文件使用 resource 类型
        generator: {
          filename: 'static/fonts/[name].[hash:8][ext]',
        },
      },
      {
        test: /\.(json|xlsx)$/,
        type: 'asset/source',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, '../src/index.html'), // HTML 模板文件
      // favicon: path.resolve(__dirname, '../src/assets/favicon.ico'), // 网站图标
      inject: true, // 自动注入打包后的文件
    }),
    new DefinePlugin({
      'process.env.PUBLIC_PATH': JSON.stringify(publicPath || '/'),
    }),
    new WebpackBar({
      name: isDEV ? 'Development' : 'Production', // 进度条名称
      color: '#29d', // 进度条颜色
    }),
    ...(!isDEV
      ? [
          new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css',
            chunkFilename: '[id].[contenthash].css',
          }),
        ]
      : []), // 仅在生产环境使用插件
  ],
  // 统计信息配置
  stats: {
    modules: false, // 不显示模块信息
    children: false, // 不显示子进程信息
  },
};
