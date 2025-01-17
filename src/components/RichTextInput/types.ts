import { NamePath } from 'antd/es/form/interface';
import { ParamClickData } from './customNode/ParamItem';
import { RichTextChangeOptions } from './hooks/useEditorConfig';
import { EditorContentProps as TiptapEditorContentProps } from '@tiptap/react';
import { _nameKey } from './utils';

/** 编辑器内容格式 */
export type EditorContent = {
  html: string;
  text: string;
  json?: Record<string, any>;
};

/** 编辑器模式 */
export enum LineMode {
  /** 单行 */
  SINGLE = 'SINGLE',
  /** 多行 */
  MULTI = 'MULTI',
}

/** 插入参数的选项 */
export type InsertParamsOptions = {
  /** 保存文本占位的名称 额外参数key */
  _key: string;
  /** 额外数据 */
  _extra: Record<string, any> & {
    /** 节点占位显示名称 */
    [_nameKey]: string; //这个和_name是同样的效果 且这个是必传的因为涉及到数据回显显示 _name可以不传
  };
};

/** 编辑器节点数据结构 */
export type CustomNode = Omit<InsertParamsOptions, '_extra'> & {
  _extra: string;
};

/** 编辑器实例接口 */
export interface RichTextInputInstance {
  /** 插入参数方法 */
  insertParams: (options: InsertParamsOptions) => void;
  /** 获取编辑器内容 */
  getContent: () => EditorContent;
  /** 设置编辑器内容 */
  setContent: (content: string) => void;
  /** 清空编辑器内容 */
  clear: () => void;
  /** 聚焦编辑器 */
  focus: () => void;
  /** 失焦编辑器 */
  blur: () => void;
  /** 是否为空 */
  isEmpty: () => boolean;
  /** 是否可编辑 */
  isEditable: () => boolean;
  /** 设置编辑器是否可编辑 */
  setEditable: (editable: boolean) => void;
}

/** 编辑器基础属性 */
interface BaseEditorProps {
  /** 编辑器模式 */
  lineMode?: LineMode;
  /** 高度 */
  height?: number;
  /** 最大长度 - 编辑器本身自带的字符限制会影响中文输入法下的输入 */
  // maxLength?: number;
  /** 占位符 */
  placeholder?: string;
  /** 只读模式 */
  readonly?: boolean;
  /** 自动聚焦 */
  autofocus?: boolean;
  className?: string;
}

/** 编辑器内容组件属性 */
export type EditorContentProps = Omit<TiptapEditorContentProps, 'ref'> & BaseEditorProps;

/** 编辑器属性 */
export interface RichTextInputProps extends Partial<BaseEditorProps> {
  /** 内容变化回调 */
  onChange?: (value: string) => void;
  /** 初始内容 */
  value?: string;
  /** 富文本变化回调 */
  onRichTextChange?: (options: RichTextChangeOptions) => void;
  /** 参数点击回调 */
  onParamClick?: (data: ParamClickData) => void;
  /** 额外参数存的地址 */
  extraDataName?: NamePath[];
}
