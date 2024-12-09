import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { translate } from './core/translate';
import { LOCALE_CONFIG, DEFAULT_LOCALE, LocaleEnum } from './config';
import _ from 'lodash';
import { TranslationItem } from './types';
import { FileService, getCachedTranslation, setCachedTranslation } from './utils/file';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOCALES_DIR = path.resolve(__dirname, '../../src/locales');
const SOURCE_LOCALE_PATH = path.resolve(LOCALES_DIR, `${LOCALE_CONFIG[DEFAULT_LOCALE].messages}.ts`);

async function main() {
  try {
    if (
      !(await fs
        .access(SOURCE_LOCALE_PATH)
        .then(() => true)
        .catch(() => false))
    ) {
      throw new Error(`未找到源语言文件: ${SOURCE_LOCALE_PATH}`);
    }

    // 读取源文件内容
    const sourceContent = await FileService.readFile(SOURCE_LOCALE_PATH);

    // 获取源语言的所有翻译项
    const sourceItems = FileService.extractTranslationItems(sourceContent);
    const sourceKeys = sourceItems.map((item) => item.key);
    const sourceValues = sourceItems.map((item) => item.value);

    // 获取目标语言列表
    const targetLocales = _.entries(LOCALE_CONFIG).filter(([key]) => key !== DEFAULT_LOCALE) as Array<
      [LocaleEnum, (typeof LOCALE_CONFIG)[LocaleEnum]]
    >;
    console.log(`🔄 开始处理 ${targetLocales.length} 个目标语言`);

    // 读取并处理所有目标语言文件
    const targetLocaleFiles = await Promise.all(
      targetLocales.map(async ([locale, config]) => {
        const filePath = path.resolve(LOCALES_DIR, `${config.messages}.ts`);
        let content = '';
        try {
          if (
            await fs
              .access(filePath)
              .then(() => true)
              .catch(() => false)
          ) {
            content = await FileService.readFile(filePath);
          } else {
            console.log(`⚠️ 未找到语言文件 ${config.messages}.ts，将创建新文件`);
          }
        } catch (error) {
          console.error(`❌ 读取语言文件 ${config.messages}.ts 失败:`, error);
        }
        return { locale, content };
      }),
    );

    // 翻译并生成目标语言文件
    for (const [index, [locale, config]] of targetLocales.entries()) {
      const targetFile = targetLocaleFiles[index];
      if (!targetFile) {
        throw new Error(`未找到语言文件: ${config.messages}.ts`);
      }
      const { content: targetContent } = targetFile;
      const existingItems = targetContent ? FileService.extractTranslationItems(targetContent) : [];
      const existingTranslations = new Map(existingItems.map((item) => [item.key, item]));

      const newItems: TranslationItem[] = [];
      const textsToTranslate: Array<{ key: string; value: string }> = [];

      // 收集需要翻译的文本
      for (let i = 0; i < sourceKeys.length; i++) {
        const key = sourceKeys[i];
        if (!key) continue; // 跳过没有key的项

        const sourceValue = sourceValues[i];
        if (!sourceValue) continue; // 跳过没有value的项

        // 检查是否已有翻译
        const existingTranslation = existingTranslations.get(key);
        if (existingTranslation) {
          newItems.push(existingTranslation);
        } else {
          // 检查缓存
          const cachedTranslation = getCachedTranslation(`${locale}:${sourceValue}`);
          if (cachedTranslation) {
            newItems.push({
              key,
              value: cachedTranslation,
              rawText: `${key}: '${cachedTranslation}',`,
            });
          } else {
            textsToTranslate.push({ key, value: sourceValue });
          }
        }
      }

      // 批量翻译
      if (textsToTranslate.length > 0) {
        console.log(`🔄 正在翻译 ${textsToTranslate.length} 条文本到 ${locale}...`);
        try {
          const translations = await translate.translateGroup(
            textsToTranslate.map((item) => item.value),
            LOCALE_CONFIG[locale].translateCode,
          );

          // 处理翻译结果
          translations.forEach((translatedValue, index) => {
            const item = textsToTranslate[index];
            if (!item) {
              console.warn(`⚠️ 找不到索引 ${index} 的原文本，跳过处理`);
              return;
            }

            if (!translatedValue) {
              console.warn(`⚠️ 索引 ${index} 的翻译结果为空，使用原文：${item.value}`);
              translatedValue = item.value;
            }

            const { key, value: sourceValue } = item;
            setCachedTranslation(`${locale}:${sourceValue}`, translatedValue);
            newItems.push({
              key,
              value: translatedValue,
              rawText: `${key}: '${translatedValue}',`,
            });
          });
          console.log(`✅ 翻译完成`);
        } catch (error) {
          console.error('❌ 翻译过程中出现错误:', error);
          // 翻译失败时使用原文
          textsToTranslate.forEach((item) => {
            if (!item) return;
            newItems.push({
              key: item.key,
              value: item.value,
              rawText: `${item.key}: '${item.value}',`,
            });
          });
        }
      }

      // 生成目标语言文件
      await FileService.generateLocaleFile(sourceItems, newItems, locale, sourceContent, LOCALES_DIR);
      console.log(`✅ 已生成语言文件: ${config.messages}.ts`);
    }

    // 收集所有语言文件的内容用于生成Excel
    const allLocaleFiles = await Promise.all([
      // 添加源语言文件
      Promise.resolve({
        locale: DEFAULT_LOCALE as LocaleEnum,
        items: sourceItems,
      }),
      // 添加目标语言文件
      ...targetLocales.map(async ([locale, config]) => {
        const filePath = path.resolve(LOCALES_DIR, `${config.messages}.ts`);
        const content = await FileService.readFile(filePath);
        const items = FileService.extractTranslationItems(content);
        return { locale, items };
      }),
    ]);

    // 生成Excel文件
    await FileService.generateI18nExcel(allLocaleFiles);

    console.log('🎉 所有语言文件处理完成');
  } catch (error) {
    console.error('❌ 处理过程中出现错误:', error);
    process.exit(1);
  }
}

main();
