const path = require('path');
const WebpackBar = require('webpackbar');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { DefinePlugin } = require('webpack');
const { publicPath } = require('./proxy'); // 引入端口和代理配置

const isDEV = process.env.NODE_ENV === 'development';

module.exports = {
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, '../dist'), // 输出目录
    publicPath, // 静态资源路径基于根目录
    filename: 'js/[name].js',
    chunkFilename: 'js/[name].chunk.js',
    assetModuleFilename: 'static/[ext]/[name][ext][query]',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '../src'),
      '@components': path.resolve(__dirname, '../src/components'),
      '@antd': path.resolve(__dirname, '../src/components/antd'),
      '@assets': path.resolve(__dirname, '../src/assets'),
      '@types': path.resolve(__dirname, '../src/types'),
    },
    extensions: ['.tsx', '.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true,
            },
          },
        ],
      },
      {
        test: /\.(css|less)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: isDEV ? 'style-loader' : MiniCssExtractPlugin.loader,
          },
          {
            loader: 'css-loader',
            options: {
              modules: {
                auto: (resourcePath) => /\.less$/.test(resourcePath), // 仅对 .less 文件启用模块化
                localIdentName: isDEV
                  ? '[path][name]__[local]'
                  : '[local]__[hash:base64:5]', // 开发环境和生产环境的类名格式
                exportLocalsConvention: 'asIs', // 保持类名原样
              },
              importLoaders: 1, // 确保 postcss 和 less 被正确处理
            },
          },
          'postcss-loader',
          {
            loader: 'less-loader',
            options: {
              lessOptions: { javascriptEnabled: true },
            },
          },
        ].filter(Boolean),
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource',
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/,
        exclude: /node_modules/,
        type: 'asset/resource',
      },
      {
        test: /\.(json|xlsx)$/,
        exclude: /node_modules/,
        type: 'asset/source',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, '../src/index.html'),
      favicon: path.resolve(__dirname, '../src/assets/favicon.ico'),
    }),
    new DefinePlugin({
      'process.env.PUBLIC_PATH': JSON.stringify(publicPath || '/'),
    }),
    new WebpackBar({
      name: 'Building',
      color: '#29d',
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
};
