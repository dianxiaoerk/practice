// utils/file.ts
import * as fs from 'fs';
import * as path from 'path';
import { TranslationItem } from '../types';
import { LOCALE_CONFIG, DEFAULT_LOCALE, LocaleEnum } from '@/constants/locale';
import * as XLSX from 'xlsx-js-style';
import _ from 'lodash';
import { config } from '../config';

// 编译一次正则表达式以提高性能
const TRANSLATION_REGEX = /(\S+):\s*'([^']*)',$/gm;

// 添加缓存机制
const translationCache = new Map<string, string>();

export function getCachedTranslation(key: string): string | undefined {
  return translationCache.get(key);
}

export function setCachedTranslation(key: string, value: string): void {
  translationCache.set(key, value);
}

export class FileService {
  /**
   * 从源文件中提取需要翻译的文本
   */
  static extractTranslationItems(content: string): TranslationItem[] {
    const items: TranslationItem[] = [];
    let match: RegExpExecArray | null;
    while ((match = TRANSLATION_REGEX.exec(content)) !== null) {
      if (match.length >= 3) {
        const [rawText, key, value] = match;
        if (rawText && key && value) {
          items.push({ key, value, rawText });
        }
      }
    }
    return items;
  }

  /**
   * 生成目标语言文件
   */
  static async generateLocaleFile(
    sourceItems: TranslationItem[],
    targetItems: TranslationItem[],
    targetLocale: LocaleEnum,
    sourceContent: string,
    localesDir: string,
  ): Promise<void> {
    const targetPath = path.resolve(localesDir, `${LOCALE_CONFIG[targetLocale].messages}.ts`);

    try {
      // 使用传入的源文件内容作为模板
      let content = sourceContent;
      // 替换所有文本为翻译后的文本
      sourceItems.forEach((item, index) => {
        const targetValue = targetItems[index]?.value;
        if (targetValue) {
          // 使用原始文本构造新的文本
          const newText = `${item.key}: '${targetValue}',`;
          content = content.replace(item.rawText, newText);
        }
      });

      // 写入目标文件
      await fs.promises.writeFile(targetPath, content, 'utf-8');
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`生成${targetLocale}语言文件失败: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * 读取文件内容
   */
  static async readFile(filePath: string): Promise<string> {
    try {
      return await fs.promises.readFile(filePath, 'utf-8');
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`读取文件失败: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * 生成国际化Excel文件
   */
  static async generateI18nExcel(localeFiles: Array<{ locale: LocaleEnum; items: TranslationItem[] }>) {
    try {
      // 找到默认语言的文件
      const defaultLocaleFile = localeFiles.find(({ locale }) => locale === DEFAULT_LOCALE);
      if (!defaultLocaleFile) {
        throw new Error(`未找到默认语言(${DEFAULT_LOCALE})的翻译文件`);
      }

      // 使用默认语言的keys
      const defaultKeys = defaultLocaleFile.items.map((item) => item.key);
      console.log(`📝 默认语言(${DEFAULT_LOCALE})共有 ${defaultKeys.length} 个翻译项`);

      // 创建Excel数据
      const data = defaultKeys.map((key) => {
        const row: Record<string, string> = { key };
        localeFiles.forEach(({ locale, items }) => {
          const item = items.find((i) => i.key === key);
          row[locale] = item?.value || '';
        });
        return row;
      });

      // 计算每列的最大长度
      const headers = ['key', ...localeFiles.map(({ locale }) => locale)];

      // 计算字符串实际显示宽度
      function getStringWidth(str: string): number {
        let width = 0;
        for (let i = 0; i < str.length; i++) {
          const code = str.charCodeAt(i);

          // 查找匹配的字符宽度配置
          let matched = false;
          for (const config of Object.values(LOCALE_CONFIG)) {
            for (const { ranges, width: charWidth } of config.widthRanges) {
              for (const [start, end] of ranges) {
                if (code >= start && code <= end) {
                  width += charWidth;
                  matched = true;
                  break;
                }
              }
              if (matched) break;
            }
            if (matched) break;
          }

          // 如果没有匹配的配置，使用默认宽度
          if (!matched) {
            width += 1.1; // 默认字符宽度
          }
        }
        return width;
      }

      const maxLengths = headers.reduce(
        (acc, header) => {
          // 初始长度为表头长度
          acc[header] = getStringWidth(header);
          // 遍历所有数据，找出最长的内容
          data.forEach((row) => {
            const content = row[header] || '';
            const contentWidth = getStringWidth(content);
            acc[header] = Math.max(acc[header] || 0, contentWidth);
          });
          return acc;
        },
        {} as Record<string, number>,
      );

      // 将数据转换为工作表，同时设置样式
      const aoa = [
        headers.map((header) => ({
          v: header,
          t: 's',
          s: {
            // 表头样式
            font: { bold: true },
            alignment: { horizontal: 'center' },
          },
        })), // 表头
        ...data.map((row) =>
          headers.map((header) => ({
            v: row[header] || '',
            t: 's',
          })),
        ), // 数据行
      ];

      // 创建工作表
      const ws = XLSX.utils.aoa_to_sheet(aoa);

      // 设置列宽
      const colWidths = headers.map((header) => ({
        wch: Math.min(150, Math.max(10, Math.ceil((maxLengths[header] || 0) * 1.2))), // 最小10，最大150，适当放大
      }));
      ws['!cols'] = colWidths;

      // 创建红色背景样式
      const redStyle = {
        fill: {
          fgColor: { rgb: config.excel.highlightColor },
          patternType: 'solid',
        },
      };

      // 为每个单元格设置样式
      for (let rowIndex = 1; rowIndex < aoa.length; rowIndex++) {
        // 从1开始跳过表头
        for (let colIndex = 1; colIndex < headers.length; colIndex++) {
          // 从1开始跳过key列，跳过日文列
          const header = headers[colIndex];
          if (!header || header === 'ja-JP') continue;

          const cellRef = XLSX.utils.encode_cell({ r: rowIndex, c: colIndex });
          const cell = ws[cellRef];
          const cellContent = cell.v as string;

          // 设置默认样式
          cell.s = {
            alignment: { vertical: 'center', horizontal: 'left', wrapText: true },
          };

          // 只有在启用翻译标红且内容不为空，且不是默认语言时才进行语言检测
          if (config.excel.enableTranslationHighlight && cellContent.trim() && header !== config.locale.default) {
            const detectedLang = detectLanguage(cellContent);
            const expectedLang = getExpectedLanguage(header);

            // 只有在检测到语言且与预期不符时才标红
            if (detectedLang !== 'unknown' && detectedLang !== expectedLang) {
              cell.s = {
                ...cell.s,
                ...redStyle,
              };
            }
          }
        }
      }

      // 设置第一列（key列）的样式
      for (let rowIndex = 1; rowIndex < aoa.length; rowIndex++) {
        const cellRef = XLSX.utils.encode_cell({ r: rowIndex, c: 0 });
        const cell = ws[cellRef];
        cell.s = {
          font: { bold: true },
          alignment: { vertical: 'center', horizontal: 'left', wrapText: true },
        };
      }

      // 创建工作簿并添加工作表
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'I18N');

      // 生成Excel文件
      const excelDir = path.resolve(process.cwd(), config.locale.i18n.excelDir);
      if (!fs.existsSync(excelDir)) {
        fs.mkdirSync(excelDir, { recursive: true });
      }
      const excelPath = path.resolve(excelDir, config.locale.i18n.excelName);
      XLSX.writeFile(wb, excelPath);

      // 统计每个语言的翻译完成情况
      localeFiles.forEach(({ locale, items }) => {
        if (locale !== DEFAULT_LOCALE) {
          // 统计缺失的翻译
          const missingTranslations = defaultKeys.filter((key) => {
            const item = items.find((i) => i.key === key);
            return !item || !item.value.trim(); // 如果找不到key或者value为空，都算作缺失
          });

          const translatedCount = defaultKeys.length - missingTranslations.length;
          const percentage = ((translatedCount / defaultKeys.length) * 100).toFixed(2);
          const config = Object.values(LOCALE_CONFIG).find((cfg) => cfg.messages === locale);
          console.log(`📊 ${config?.name || locale} ${config?.icon || ''} 翻译完成度: ${translatedCount}/${defaultKeys.length} (${percentage}%)`);

          // 只有当有缺失的翻译时才显示详情
          if (missingTranslations.length > 0) {
            console.log(`❌ ${config?.name || locale} ${config?.icon || ''} 缺失的翻译:`);
            missingTranslations.forEach((key) => {
              console.log(`  - ${key}`);
            });
          }
        }
      });

      console.log(`✅ Excel文件已生成: ${excelPath}`);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`生成Excel文件失败: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * 从Excel同步到国际化文件
   */
  static async syncFromExcel() {
    try {
      // 读取excel文件
      const excelPath = path.resolve(process.cwd(), config.locale.i18n.excelDir, config.locale.i18n.excelName);
      if (!fs.existsSync(excelPath)) {
        throw new Error('Excel文件不存在，请确保文件名为 ' + config.locale.i18n.excelName);
      }

      const workbook = XLSX.readFile(excelPath);
      const sheetName = workbook.SheetNames[0];
      if (!sheetName) {
        throw new Error('Excel文件中没有工作表');
      }

      const worksheet = workbook.Sheets[sheetName];
      if (!worksheet) {
        throw new Error(`找不到工作表: ${sheetName}`);
      }

      // 获取表头
      const headers: string[] = [];
      const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
      for (let col = 0; col <= range.e.c; col++) {
        const cellRef = XLSX.utils.encode_cell({ r: 0, c: col });
        const cell = worksheet[cellRef];
        headers.push(cell?.v?.toString() || '');
      }

      // 读取数据
      const data = XLSX.utils.sheet_to_json<Record<string, string>>(worksheet);

      // 生成语言文件
      const localesDir = path.resolve(process.cwd(), config.locale.i18n.outputDir);
      if (!fs.existsSync(localesDir)) {
        fs.mkdirSync(localesDir, { recursive: true });
      }

      // 按语言分组整理Excel数据
      const localeTranslations: Record<LocaleEnum, Record<string, string>> = Object.keys(LOCALE_CONFIG).reduce(
        (acc, locale) => {
          acc[locale as LocaleEnum] = {};
          return acc;
        },
        {} as Record<LocaleEnum, Record<string, string>>,
      );

      // 处理每一行Excel数据
      data.forEach((row: Record<string, string>) => {
        const key = row.key;
        if (!key) return;

        // 遍历每个语言列
        Object.keys(LOCALE_CONFIG).forEach((locale) => {
          const localeKey = locale as LocaleEnum;
          const value = row[LOCALE_CONFIG[localeKey].messages];
          if (value !== undefined && value !== null) {
            localeTranslations[localeKey][key] = String(value);
          }
        });
      });

      // 更新每个语言文件
      for (const [locale, config] of Object.entries(LOCALE_CONFIG)) {
        const localeKey = locale as LocaleEnum;
        const targetFilePath = path.resolve(localesDir, `${config.messages}.ts`);

        // 读取或创建文件内容
        let fileContent: string;
        try {
          fileContent = await this.readFile(targetFilePath);
          console.log(`📝 正在更新 ${config.messages}.ts`);
        } catch {
          // 如果文件不存在，使用默认语言文件的内容作为模板
          const defaultFilePath = path.resolve(localesDir, `${LOCALE_CONFIG[DEFAULT_LOCALE].messages}.ts`);
          fileContent = await this.readFile(defaultFilePath);
          console.log(`📝 创建新文件 ${config.messages}.ts`);
        }

        // 更新翻译内容
        const items = this.extractTranslationItems(fileContent);
        items.forEach((item) => {
          const translation = localeTranslations[localeKey][item.key];
          if (translation !== undefined) {
            const newText = `${item.key}: '${translation}',`;
            fileContent = fileContent.replace(item.rawText, newText);
          }
        });

        // 写入文件
        await fs.promises.writeFile(targetFilePath, fileContent, 'utf-8');
        console.log(`✅ 已更新 ${config.messages}.ts`);
      }

      console.log('✅ 从Excel同步到国际化文件完成');
    } catch (error) {
      console.error('❌ 同步失败:', error);
      throw error;
    }
  }

  /**
   * 写入文件内容
   */
  static async writeFile(filePath: string, content: string): Promise<void> {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        await fs.promises.mkdir(dir, { recursive: true });
      }
      await fs.promises.writeFile(filePath, content, 'utf-8');
    } catch (error) {
      throw new Error(`写入文件失败: ${error instanceof Error ? error.message : '未知错误'}`);
    }
  }
}

// 检测文本语言类型的函数
function detectLanguage(text: string): string {
  // 移除所有标点符号和空格
  const cleanText = text.replace(/[^\p{L}]/gu, '');
  if (!cleanText) return 'unknown';

  // 初始化语言检测标志
  const hasLang: Record<string, boolean> = {};
  const langRanges: Record<string, Array<[number, number]>> = {
    zh: [[0x4e00, 0x9fff]], // CJK统一汉字
    en: [
      [0x0041, 0x005a], // 大写英文字母
      [0x0061, 0x007a], // 小写英文字母
    ],
    kor: [[0xac00, 0xd7a3]], // 韩文
  };

  // 检查每个字符
  for (let i = 0; i < cleanText.length; i++) {
    const code = cleanText.charCodeAt(i);

    // 遍历每种语言的字符范围
    Object.entries(langRanges).forEach(([lang, ranges]) => {
      ranges.forEach(([start, end]) => {
        if (code >= start && code <= end) {
          hasLang[lang] = true;
        }
      });
    });
  }

  // 获取所有检测到的语言，并确保类型为 string[]
  const detectedLangs = Object.entries(hasLang)
    .filter(([_, detected]) => detected)
    .map(([lang]) => lang) as string[];

  // 如果只检测到一种语言，返回该语言
  if (detectedLangs.length === 1) {
    return detectedLangs[0] ?? 'unknown';
  }

  // 如果检测到多种语言，返回第一个检测到的语言，否则返回 'unknown'
  return detectedLangs.length > 0 ? (detectedLangs[0] ?? 'unknown') : 'unknown';
}

// 获取期望的语言代码
function getExpectedLanguage(locale: string): string {
  const config = Object.values(LOCALE_CONFIG).find((cfg) => cfg.messages === locale);
  return config?.translateCode || 'unknown';
}
