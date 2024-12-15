import { ConfigProvider, App as AntdApp, theme } from '@antd';
import { useLocale } from './LocalProvider';
import { useMemo } from 'react';
import { LOCALE_CONFIG } from '@/constants/locale';

interface AntdProviderProps {
  children: React.ReactNode;
}

export const AntdProvider: React.FC<AntdProviderProps> = ({ children }) => {
  const { locale } = useLocale();

  // 根据当前语言选择 antd 的语言包
  const antdLocale = useMemo(() => {
    const currentLocale = LOCALE_CONFIG[locale];
    return currentLocale.antd.locale;
  }, [locale]);

  return (
    <ConfigProvider
      locale={antdLocale}
      theme={{
        // 配置主题
        token: {
          colorPrimary: '#1677ff', // 主题色
          borderRadius: 2, // 全局圆角
        },
        // 配置组件级别样式
        components: {
          Button: {
            borderRadius: 2, // 按钮圆角
          },
          Input: {
            borderRadius: 2, // 输入框圆角
          },
        },
        // 配置主题算法
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
};
