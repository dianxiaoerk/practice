import { RefObject } from 'react';

// SendGrid模板相关类型
export interface SendGridTemplate {
  id?: string;
  name: string;
  subject?: string;
  html_content?: string;
  plain_content?: string;
  generation?: string;
  updated_at?: string;
  versions?: SendGridTemplateVersion[];
}

export interface SendGridTemplateVersion {
  id: string;
  template_id: string;
  active: number;
  name: string;
  html_content: string;
  plain_content: string;
  subject: string;
  updated_at: string;
}

// react-email-editor相关类型
export interface EmailEditorDesign {
  body: {
    rows: any[];
    values: {
      backgroundColor?: string;
      backgroundImage?: {
        url: string;
        fullWidth: boolean;
        repeat: boolean;
        center: boolean;
      };
      contentWidth?: string;
      fontFamily?: {
        label: string;
        value: string;
      };
      textColor?: string;
    };
  };
  counters?: {
    u_column: number;
    u_row: number;
    u_content_text: number;
    u_content_image: number;
    u_content_button: number;
    u_content_divider: number;
    u_content_html: number;
    u_content_social: number;
    u_content_video: number;
  };
}

export interface EmailEditorRef {
  editor: {
    exportHtml: (callback: (data: { design: EmailEditorDesign; html: string }) => void) => void;
    loadDesign: (design: EmailEditorDesign) => void;
    saveDesign: (callback: (design: EmailEditorDesign) => void) => void;
    setMergeTags?: (mergeTags: MergeTag[]) => void;
  };
}

export interface MergeTag {
  name: string;
  value: string;
  sample?: string;
}

// 编辑器配置类型
export interface EmailEditorConfig {
  projectId?: number;
  tools?: {
    [key: string]: {
      enabled?: boolean;
      position?: number;
    };
  };
  blocks?: any[];
  editor?: {
    minRows?: number;
    maxRows?: number;
  };
  appearance?: {
    theme?: 'light' | 'dark';
    panels?: {
      tools?: {
        dock?: 'left' | 'right';
      };
    };
  };
  mergeTags?: MergeTag[];
  designTags?: {
    [key: string]: string;
  };
  displayMode?: 'email' | 'web';
  locale?: string;
}

// Hooks返回类型
export interface UseEmailEditorReturn {
  // 编辑器实例引用
  editorRef: RefObject<EmailEditorRef>;
  // 编辑器内容状态
  design: EmailEditorDesign | null;
  html: string;
  // 模板相关方法
  importTemplate: (template: SendGridTemplate | EmailEditorDesign | string) => Promise<void>;
  exportTemplate: () => Promise<EmailEditorDesign | null>;
  exportHtml: () => Promise<string>;
  // 重置编辑器
  resetEditor: () => void;
  // 加载状态
  loading: boolean;
  // 错误处理
  error: string | null;
  // 清除错误
  clearError: () => void;
}

// 组件Props类型
export interface EmailEditorProps {
  config?: EmailEditorConfig;
  onDesignLoad?: (design: EmailEditorDesign) => void;
  onLoad?: () => void;
  onReady?: () => void;
  style?: React.CSSProperties;
  minHeight?: number;
  className?: string;
}

export interface TemplateImporterProps {
  onImport: (template: SendGridTemplate | EmailEditorDesign | string) => void;
  loading?: boolean;
  className?: string;
}

// 模板导入结果类型
export interface TemplateImportResult {
  success: boolean;
  data?: EmailEditorDesign;
  error?: string;
}

// 文件上传类型
export interface UploadFile {
  uid: string;
  name: string;
  status: 'uploading' | 'done' | 'error';
  response?: any;
  percent?: number;
}
