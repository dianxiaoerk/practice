import { NamePath } from 'antd/es/form/interface';
import { ParamClickData } from './customNode/ParamItem';
import { InsertParamsOptions } from './hooks/useEditorConfig';

export interface EditorContent {
  html: string;
  text: string;
  json?: Record<string, any>;
}

export interface EditorChangeEvent {
  content: EditorContent;
  source: 'user' | 'api';
}

export enum LineMode {
  /** 单行 */
  SINGLE = 'SINGLE',
  /** 多行 */
  MULTI = 'MULTI',
}

export type EditorInstance = {
  getHTML: () => string;
  getJSON: () => Record<string, any>;
  isEmpty: () => boolean;
  focus: () => void;
  blur: () => void;
};

export type EditorOptions = {
  placeholder?: string;
  readonly?: boolean;
  autofocus?: boolean;
  maxLength?: number;
};

export interface RichTextInputProps {
  /** 内容变化回调 */
  onChange?: (value: string) => void;
  /** 初始内容 */
  value?: string;
  /** 富文本变化回调 */
  onRichTextChange?: (options: InsertParamsOptions) => void;
  /** 参数点击回调 */
  onParamClick?: (data: ParamClickData) => void;
  /** 额外参数存的地址 */
  extraDataName?: NamePath[];
  /** 编辑器模式 */
  lineMode?: LineMode;
  /** 高度 */
  height?: number;
  /** 配置选项 */
  options?: EditorOptions;
  /** 类名 */
  className?: string;
  /** 样式 */
  style?: React.CSSProperties;
}

/** 富文本编辑器实例接口 */
export type RichTextInputInstance = {
  /** 插入参数到编辑器 */
  insertParams: (options: InsertParamsOptions) => void;
};

export type CustomNode = {
  key: string;
  content: string;
  name: string;
  _extra: string;
};
