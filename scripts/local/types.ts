import { LocaleConfig } from '@/constants';

export type TranslationMap = Record<string, string>;

export interface TranslationItem {
  key: string;
  value: string;
  rawText: string;
}

export type LocaleFile = LocaleConfig & {
  localeKeyValuePairs: TranslationItem[];
};
