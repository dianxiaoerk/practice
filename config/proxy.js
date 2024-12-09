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
    // 需要代理的路径模式列表
    context: [
      `/*.*`, // 代理所有带后缀的文件请求
      `/api/**`, // 代理所有 /api 开头的接口请求
    ],
    target: PROXY_CONFIG.target, // 代理的目标地址
    changeOrigin: true, // 修改请求头中的 Origin，解决跨域问题
    secure: false, // 是否验证SSL证书
  },
  {
    // 需要代理的路径模式列表
    context: [
      `/api2/`, // 代理所有 /api2 开头的接口请求
    ],
    target: PROXY_CONFIG.target, // 代理的目标地址
    changeOrigin: true, // 修改请求头中的 Origin，解决跨域问题
    secure: false, // 是否验证SSL证书
  },
];

module.exports = proxy;
