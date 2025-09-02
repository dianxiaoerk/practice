import { DeviceType } from './index';

// 不同设备的基准字体大小
const BASE_FONT_SIZES = {
  desktop: 16, // 电脑端基准 16px
  tablet: 15, // iPad端基准 15px
  mobile: 14, // 手机端基准 14px
};

/**
 * 获取设备的显示配置
 */
export const getDeviceConfig = (device: DeviceType) => {
  switch (device) {
    case 'desktop':
      return { width: 600, name: '电脑端', baseFontSize: BASE_FONT_SIZES.desktop };
    case 'tablet':
      return { width: 480, name: 'iPad端', baseFontSize: BASE_FONT_SIZES.tablet };
    case 'mobile':
      return { width: 320, name: '手机端', baseFontSize: BASE_FONT_SIZES.mobile };
    default:
      return { width: 600, name: '电脑端', baseFontSize: BASE_FONT_SIZES.desktop };
  }
};
