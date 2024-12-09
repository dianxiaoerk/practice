import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { LOCALE_CONFIG, DEFAULT_LOCALE, LocaleEnum } from '../../src/constants/locale';

// 直接读取并解析 .env.local 文件
const envConfig = dotenv.parse(fs.readFileSync(path.resolve(process.cwd(), '.env.local')));

export { LOCALE_CONFIG, DEFAULT_LOCALE, LocaleEnum };

export const config = {
  locale: {
    config: LOCALE_CONFIG,
    default: DEFAULT_LOCALE,
    // 国际化文件相关配置
    i18n: {
      // 国际化文件生成路径
      outputDir: 'src/locales',
      // Excel文件路径
      excelDir: 'src/locales',
      // Excel文件名
      excelName: 'i18n.xlsx',
    },
  },
  translate: {
    current: 'baidu',
    config: {
      baseUrl: 'https://api.fanyi.baidu.com/api/trans/vip/translate',
      appId: envConfig.BAIDU_TRANSLATE_APP_ID || '',
      secret: envConfig.BAIDU_TRANSLATE_SECRET || '',
      from: LOCALE_CONFIG[DEFAULT_LOCALE].translateCode,
      supportedLanguages: Object.entries(LOCALE_CONFIG).reduce(
        (acc, [locale, config]) => {
          if (config.translateCode) {
            acc[locale] = config.translateCode;
          }
          return acc;
        },
        {} as Record<string, string>,
      ),
      maxCharsPerRequest: 2000,
      delayBetweenRequests: 500,
      delimiter: '\n',
    },
  },
  excel: {
    enableTranslationHighlight: true,
    highlightColor: 'FFCDD2',
  },
} as const;

export default config;
