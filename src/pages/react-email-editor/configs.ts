import { EmailEditorConfig, MergeTag, EmailEditorDesign, SendGridTemplate } from './types';

// 默认的合并标签配置
export const DEFAULT_MERGE_TAGS: MergeTag[] = [
  {
    name: 'First Name',
    value: '{{first_name}}',
    sample: 'John',
  },
  {
    name: 'Last Name',
    value: '{{last_name}}',
    sample: 'Doe',
  },
  {
    name: 'Email',
    value: '{{email}}',
    sample: 'john.doe@example.com',
  },
  {
    name: 'Company',
    value: '{{company}}',
    sample: 'Acme Corp',
  },
  {
    name: 'Phone',
    value: '{{phone}}',
    sample: '+1 (555) 123-4567',
  },
];

// 编辑器工具栏配置
export const EDITOR_TOOLS = {
  // 基础内容工具
  text: { enabled: true, position: 1 },
  image: { enabled: true, position: 2 },
  button: { enabled: true, position: 3 },
  divider: { enabled: true, position: 4 },
  html: { enabled: true, position: 5 },

  // 布局工具
  columns: { enabled: true, position: 6 },

  // 社交媒体工具
  social: { enabled: true, position: 7 },

  // 高级工具
  video: { enabled: true, position: 8 },
  timer: { enabled: false, position: 9 },

  // 电商工具（如果需要）
  product: { enabled: false, position: 10 },
};

// 默认编辑器配置
export const DEFAULT_EDITOR_CONFIG: EmailEditorConfig = {
  // 项目ID（可选，用于保存到云端）
  projectId: undefined,

  // 工具栏配置
  tools: EDITOR_TOOLS,

  // 编辑器设置
  editor: {
    minRows: 1,
    maxRows: 50,
  },

  // 外观设置
  appearance: {
    theme: 'light',
    panels: {
      tools: {
        dock: 'left',
      },
    },
  },

  // 合并标签
  mergeTags: DEFAULT_MERGE_TAGS,

  // 显示模式
  displayMode: 'email',

  // 本地化
  locale: 'zh-CN',
};

// SendGrid模板转换配置
export const SENDGRID_CONFIG = {
  // 支持的模板版本
  supportedVersions: ['legacy', 'dynamic'],

  // HTML内容提取规则
  htmlContentKey: 'html_content',

  // 默认模板结构
  defaultTemplate: {
    subject: '{{subject}}',
    preheader: '',
  },
};

// 默认空白设计模板
export const BLANK_DESIGN: EmailEditorDesign = {
  body: {
    rows: [],
    values: {
      backgroundColor: '#ffffff',
      contentWidth: '600px',
      fontFamily: {
        label: 'Arial',
        value: 'arial,helvetica,sans-serif',
      },
      textColor: '#000000',
    },
  },
  counters: {
    u_column: 1,
    u_row: 1,
    u_content_text: 1,
    u_content_image: 1,
    u_content_button: 1,
    u_content_divider: 1,
    u_content_html: 1,
    u_content_social: 1,
    u_content_video: 1,
  },
};

// 示例SendGrid模板（用于测试）
export const SAMPLE_SENDGRID_TEMPLATE: SendGridTemplate = {
  id: 'sample-template',
  name: '示例邮件模板',
  subject: '欢迎使用我们的服务！',
  html_content: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>欢迎邮件</title>
    </head>
    <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
            <h1 style="color: #333333; text-align: center;">欢迎加入我们！</h1>
            <p style="color: #666666; line-height: 1.6;">
                亲爱的 {{first_name}}，
            </p>
            <p style="color: #666666; line-height: 1.6;">
                感谢您注册我们的服务。我们很高兴您能加入我们的社区！
            </p>
            <div style="text-align: center; margin: 30px 0;">
                <a href="#" style="background-color: #007bff; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
                    开始使用
                </a>
            </div>
            <p style="color: #666666; line-height: 1.6; font-size: 14px;">
                如果您有任何问题，请随时联系我们的客服团队。
            </p>
            <hr style="border: none; border-top: 1px solid #eeeeee; margin: 20px 0;">
            <p style="color: #999999; font-size: 12px; text-align: center;">
                此邮件由系统自动发送，请勿回复。
            </p>
        </div>
    </body>
    </html>
  `,
  plain_content: `
    欢迎加入我们！

    亲爱的 {{first_name}}，

    感谢您注册我们的服务。我们很高兴您能加入我们的社区！

    如果您有任何问题，请随时联系我们的客服团队。

    此邮件由系统自动发送，请勿回复。
  `,
  generation: 'dynamic',
  updated_at: new Date().toISOString(),
};

// 工具函数：验证SendGrid模板格式
export const validateSendGridTemplate = (template: any): template is SendGridTemplate => {
  return (
    typeof template === 'object' &&
    template !== null &&
    typeof template.name === 'string' &&
    (typeof template.html_content === 'string' || typeof template.html_content === 'undefined')
  );
};

// 工具函数：将HTML字符串转换为编辑器设计
export const convertHtmlToDesign = (htmlContent: string): EmailEditorDesign => {
  if (!htmlContent || typeof htmlContent !== 'string') {
    return BLANK_DESIGN;
  }

  // 清理HTML内容，移除script标签等不安全内容
  const cleanHtml = htmlContent
    .replace(/<script[^>]*>.*?<\/script>/gi, '') // 移除script标签
    .replace(/<link[^>]*>/gi, '') // 移除link标签
    .replace(/on\w+="[^"]*"/gi, '') // 移除事件处理器
    .trim();

  // 提取body内容，如果存在的话
  const bodyMatch = cleanHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const contentHtml = bodyMatch ? bodyMatch[1] : cleanHtml;

  // 直接使用HTML内容，不需要额外处理

  return {
    body: {
      rows: [
        {
          id: 'u_row_1',
          cells: [1],
          columns: [
            {
              id: 'u_column_1',
              contents: [
                {
                  id: 'u_content_html_1',
                  type: 'html',
                  values: {
                    containerPadding: '10px',
                    anchor: '',
                    html: contentHtml,
                  },
                },
              ],
              values: {
                backgroundColor: '',
                padding: '0px',
                border: {},
                borderRadius: '0px',
              },
            },
          ],
          values: {
            displayCondition: null,
            columns: false,
            backgroundColor: '',
            columnsBackgroundColor: '',
            padding: '0px',
            anchor: '',
            hideDesktop: false,
          },
        },
      ],
      values: {
        backgroundColor: '#ffffff',
        contentWidth: '600px',
        fontFamily: {
          label: 'Arial',
          value: 'arial,helvetica,sans-serif',
        },
        textColor: '#000000',
      },
    },
    counters: {
      u_column: 2,
      u_row: 2,
      u_content_text: 1,
      u_content_image: 1,
      u_content_button: 1,
      u_content_divider: 1,
      u_content_html: 2,
      u_content_social: 1,
      u_content_video: 1,
    },
  };
};

// 工具函数：将SendGrid模板转换为编辑器设计
export const convertSendGridToDesign = (template: SendGridTemplate): EmailEditorDesign => {
  if (!template.html_content) {
    return BLANK_DESIGN;
  }

  // 简单的HTML内容转换为文本块
  const textContent = template.html_content
    .replace(/<[^>]*>/g, '') // 移除HTML标签
    .trim();

  return {
    body: {
      rows: [
        {
          id: 'u_row_1',
          cells: [1],
          columns: [
            {
              id: 'u_column_1',
              contents: [
                {
                  id: 'u_content_text_1',
                  type: 'text',
                  values: {
                    containerPadding: '10px',
                    anchor: '',
                    fontSize: '14px',
                    textAlign: 'left',
                    lineHeight: '140%',
                    text: `<p style="font-size: 14px; line-height: 140%;">${textContent}</p>`,
                  },
                },
              ],
              values: {
                backgroundColor: '',
                padding: '0px',
                border: {},
                borderRadius: '0px',
              },
            },
          ],
          values: {
            displayCondition: null,
            columns: false,
            backgroundColor: '',
            columnsBackgroundColor: '',
            padding: '0px',
            anchor: '',
            hideDesktop: false,
          },
        },
      ],
      values: {
        backgroundColor: '#ffffff',
        contentWidth: '600px',
        fontFamily: {
          label: 'Arial',
          value: 'arial,helvetica,sans-serif',
        },
        textColor: '#000000',
      },
    },
    counters: {
      u_column: 2,
      u_row: 2,
      u_content_text: 2,
      u_content_image: 1,
      u_content_button: 1,
      u_content_divider: 1,
      u_content_html: 1,
      u_content_social: 1,
      u_content_video: 1,
    },
  };
};
