export interface EditorContent {
  html: string;
  text: string;
  json?: Record<string, any>;
}

export interface EditorChangeEvent {
  content: EditorContent;
  source: 'user' | 'api';
}
