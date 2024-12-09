import path from 'path';
import { fileURLToPath } from 'url';
import { LOCALE_CONFIG, LocaleEnum } from './config';
import { FileService } from './utils/file';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCALES_DIR = path.resolve(__dirname, '../../src/locales');

async function main() {
  try {
    // 读取所有语言文件
    const localeFiles = await Promise.all(
      Object.entries(LOCALE_CONFIG).map(async ([locale, config]) => {
        const filePath = path.resolve(LOCALES_DIR, `${config.messages}.ts`);
        const content = await FileService.readFile(filePath);
        const items = FileService.extractTranslationItems(content);
        return { locale: locale as LocaleEnum, items };
      }),
    );

    // 生成Excel文件
    await FileService.generateI18nExcel(localeFiles);
    console.log('✅ 国际化文件同步到Excel完成');
  } catch (error) {
    console.error('❌ 同步失败:', error);
    process.exit(1);
  }
}

main();
