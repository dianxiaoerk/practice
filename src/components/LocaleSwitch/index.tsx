import React from 'react';
import { Select } from '@antd';
import { LocaleEnum, LOCALE_CONFIG } from '@/constants/locale';
import { i18n } from '@/utils/i18n';

interface LocaleSwitchProps {
  value: LocaleEnum;
  onChange: (locale: LocaleEnum) => void;
}

const LocaleSwitch: React.FC<LocaleSwitchProps> = ({ value, onChange }) => {
  const handleChange = async (newLocale: LocaleEnum) => {
    await i18n.setLocale(newLocale);
    onChange(newLocale);
  };

  return (
    <Select value={value} onChange={handleChange} style={{ width: 120 }}>
      {Object.entries(LOCALE_CONFIG).map(([locale, config]) => (
        <Select.Option key={locale} value={locale}>
          {config.name}
        </Select.Option>
      ))}
    </Select>
  );
};

export default LocaleSwitch;
