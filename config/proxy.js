const port = 9324;
const publicPath = '/';

const PROXYS_CONFIG_MAP = {
  DEV: {
    target: 'https://dev.xxx.com/',
  },
  SIT: {
    target: 'https://sit.xxx.com/',
  },
  QA: {
    target: 'https://qa.xxx.com/',
  },
};

const PROXY_CONFIG = PROXYS_CONFIG_MAP['DEV']; // 动态选择代理目标

// 定义代理规则
const proxy = [
  {
    context: [`/*.*`, `/api/**`],
    target: PROXY_CONFIG.target,
    changeOrigin: true,
    secure: false,
  },
  {
    context: [`/api2/`],
    target: PROXY_CONFIG.target,
    changeOrigin: true,
    secure: false,
  },
];

module.exports = {
  proxy,
  port,
  publicPath,
};
