import React from 'react';
import { Select } from '@antd';
import { LOCALE_CONFIG } from '@/constants/locale';
import { useLocale } from '@/providers/LocalProvider';

interface LocaleSwitchProps {
  className?: string;
  style?: React.CSSProperties;
}

const LocaleSwitch: React.FC<LocaleSwitchProps> = ({ className, style }) => {
  const { locale, setLocale } = useLocale();

  return (
    <Select value={locale} onChange={setLocale} style={{ width: 120, ...style }} className={className}>
      {Object.entries(LOCALE_CONFIG).map(([localeKey, config]) => (
        <Select.Option key={localeKey} value={localeKey}>
          {config.name}
        </Select.Option>
      ))}
    </Select>
  );
};

export default LocaleSwitch;
