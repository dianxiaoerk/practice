import { Editor } from '@tiptap/react';
import { EditorConfig } from '../configs';

export type CommonBarProps = {
  editor: Editor;
  editorState: EditorConfig['editorState'];
};

export type LinkParams = {
  key: string;
  [key: string]: any;
};

export type ParamsValue = LinkParams;

export type ParamConfigs = {
  links?: LinkParams[];
  paramsDescription?: any;
  onParamsChange?: (key: string, data: ParamsValue, operate: 'edit' | 'delete' | 'add') => void;
};
