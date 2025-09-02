import { ParamConfigs } from '../MenuBar/type';

interface EmailMetadata {
  subject?: string;
  sender?: string;
  attachments?: string;
}

interface EmailGenerateOptions {
  content: string;
  paramConfigs: ParamConfigs;
  metadata?: EmailMetadata;
  includeResponsive?: boolean; // 是否包含响应式样式
}

/**
 * 生成邮件兼容的CSS样式
 */
const generateEmailStyles = (includeResponsive: boolean = true): string => {
  const baseStyles = `
    /* 重置样式 */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333333;
      background-color: #ffffff;
    }

    /* 容器样式 */
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #ffffff;
    }

    /* 文本样式 */
    p {
      margin: 0 0 16px 0;
      line-height: 1.6;
    }

    p:last-child {
      margin-bottom: 0;
    }

    /* 图片样式 */
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    .custom-image {
      border-radius: 4px;
    }

    /* 表格样式 */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: 14px;
    }

    th, td {
      border: 1px solid #e8e8e8;
      padding: 8px 12px;
      text-align: left;
    }

    th {
      background-color: #f5f5f5;
      font-weight: 500;
    }

    /* 列表样式 */
    ul, ol {
      margin: 16px 0;
      padding-left: 24px;
    }

    li {
      margin-bottom: 4px;
    }

    /* 链接样式 */
    a {
      color: #1890ff;
      text-decoration: underline;
    }

    a:hover {
      color: #40a9ff;
    }

    /* 按钮样式 */
    .custom-button,
    span[data-type="custom-button"],
    a[data-type="custom-button"] {
      display: inline-block !important;
      text-align: center !important;
      text-decoration: none !important;
      border: none !important;
      cursor: pointer !important;
      font-weight: 500 !important;
      user-select: none !important;
      box-sizing: border-box !important;
      vertical-align: middle !important;
      /* 保持内联样式的固定尺寸，仅在媒体查询中调整 */
    }

    /* 水平分割线 */
    hr {
      border: none;
      border-top: 1px solid #e8e8e8;
      margin: 20px 0;
    }
  `;

  const responsiveStyles = `
    /* 响应式样式 */
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        padding: 10px !important;
      }

      table {
        font-size: 12px !important;
      }

      th, td {
        padding: 6px 8px !important;
      }

    }

    @media only screen and (max-width: 480px) {
      .email-container {
        padding: 8px !important;
      }

    }
  `;

  return includeResponsive ? baseStyles + responsiveStyles : baseStyles;
};

/**
 * 处理链接参数，将外部存储的参数合并到HTML中
 */
const processLinkParams = (html: string, paramConfigs: ParamConfigs): string => {
  const { links = [] } = paramConfigs;

  if (links.length === 0) return html;

  // 处理所有带 data-key 的元素
  return html.replace(/(<[^>]*data-key\s*=\s*["']([^"']+)["'][^>]*>)/g, (match, elementStart, key) => {
    const linkData = links.find((link) => link.key === key);

    if (linkData) {
      // 如果找到对应的链接数据，可以在这里添加额外的属性
      // 比如追踪参数、UTM参数等
      if (linkData.tracking || linkData.enableTracking) {
        // 添加追踪相关属性
        return elementStart.replace('>', ' data-tracking="true">');
      }
    }

    return match;
  });
};

/**
 * 生成完整的邮件HTML结构
 * @param options 生成选项
 * @returns 完整的HTML字符串
 */
export const generateEmailHtml = (options: EmailGenerateOptions): string => {
  const { content, paramConfigs, metadata = {}, includeResponsive = true } = options;

  // 处理内容中的链接参数
  const processedContent = processLinkParams(content, paramConfigs);

  // 生成CSS样式
  const styles = generateEmailStyles(includeResponsive);

  // 生成完整的HTML结构
  const emailHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="format-detection" content="telephone=no">
  <meta name="format-detection" content="date=no">
  <meta name="format-detection" content="address=no">
  <meta name="format-detection" content="email=no">
  ${metadata.subject ? `<title>${metadata.subject}</title>` : ''}
  <style type="text/css">
    ${styles}
  </style>
  <!--[if mso]>
  <style type="text/css">
    /* Outlook 特定样式 */
    table {
      border-collapse: collapse;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }

    img {
      -ms-interpolation-mode: bicubic;
    }
  </style>
  <![endif]-->
</head>
<body>
  <div class="email-container">
    ${processedContent}
  </div>
</body>
</html>`.trim();

  return emailHtml;
};

/**
 * 从完整的邮件HTML中解析出编辑器内容和配置
 * @param fullHtml 完整的邮件HTML
 * @returns 解析出的内容和配置
 */
export const parseEmailHtml = (
  fullHtml: string,
): {
  content: string;
  paramConfigs: ParamConfigs;
  metadata: EmailMetadata;
} => {
  // 提取邮件容器中的内容
  const contentMatch = fullHtml.match(/<div class="email-container">([\s\S]*?)<\/div>/);
  const content = contentMatch?.[1]?.trim() || '';

  // 提取元数据
  const titleMatch = fullHtml.match(/<title>(.*?)<\/title>/);
  const subject = titleMatch ? titleMatch[1] : '';

  // 解析链接参数
  const links: any[] = [];
  const keyMatches = content?.match(/data-key\s*=\s*["']([^"']+)["']/g) || [];

  keyMatches.forEach((match) => {
    const keyMatch = match.match(/data-key\s*=\s*["']([^"']+)["']/);
    if (keyMatch) {
      const key = keyMatch[1];
      // 这里可以根据需要添加更多的参数解析逻辑
      links.push({
        key,
        // 其他参数需要根据实际存储结构来解析
      });
    }
  });

  return {
    content,
    paramConfigs: { links },
    metadata: { subject },
  };
};

/**
 * 设置表单的邮件数据（用于回显）
 * @param form Antd表单实例
 * @param fullHtml 完整的邮件HTML
 */
export const setFormEmailData = (form: any, fullHtml: string) => {
  const { content, paramConfigs, metadata } = parseEmailHtml(fullHtml);

  // 设置表单数据
  form.setFieldsValue({
    subject: metadata.subject,
    sender: metadata.sender,
    attachments: metadata.attachments,
    email: {
      content,
      links: paramConfigs.links,
    },
  });

  return { content, paramConfigs, metadata };
};
