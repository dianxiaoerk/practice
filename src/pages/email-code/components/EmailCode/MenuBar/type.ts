import { Editor } from '@tiptap/react';
import { EditorConfig } from '../configs';

export type CommonBarProps = {
  editor: Editor;
  editorState: EditorConfig['editorState'];
};

export type ParamConfigs = {
  links?: any[];
  paramsDescription?: any;
  onParamsChange?: (key: string, data: Record<string, any>, operate: 'edit' | 'remove' | 'add') => void;
};
