const subject = '标题';

// 邮件HTML兼容性处理函数
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const processEmailHTML = (html: string) => {
  const warnings = [];
  let processedHTML = html;

  // 1. 移除不支持的CSS样式和属性
  processedHTML = processedHTML.replace(/style="[^"]*"/g, (match) => {
    let styles = match.replace(/style="/g, '').replace(/"/g, '');

    // 移除不兼容的CSS属性
    const unsupportedCss = [
      'border-radius',
      'box-shadow',
      'text-shadow',
      'transform',
      'transition',
      'animation',
      'flex',
      'grid',
      'position: fixed',
      'position: sticky',
    ];

    unsupportedCss.forEach((css) => {
      if (styles.includes(css)) {
        warnings.push(`检测到不兼容的CSS属性: ${css}`);
        styles = styles.replace(new RegExp(css + ':[^;]*;?', 'g'), '');
      }
    });

    return styles ? `style="${styles}"` : '';
  });

  // 2. 转换现代HTML标签为兼容标签
  const tagReplacements = {
    '<strong>': '<b>',
    '</strong>': '</b>',
    '<em>': '<i>',
    '</em>': '</i>',
  };

  Object.entries(tagReplacements).forEach(([modern, legacy]) => {
    processedHTML = processedHTML.replace(new RegExp(modern, 'g'), legacy);
  });

  // 3. 处理列表 - 添加明确的样式
  processedHTML = processedHTML.replace(/<ul>/g, '<ul style="margin: 16px 0; padding-left: 30px;">');
  processedHTML = processedHTML.replace(/<ol>/g, '<ol style="margin: 16px 0; padding-left: 30px;">');
  processedHTML = processedHTML.replace(/<li>/g, '<li style="margin: 4px 0;">');

  // 4. 处理段落间距
  processedHTML = processedHTML.replace(/<p>/g, '<p style="margin: 16px 0; line-height: 1.5;">');

  // 5. 处理引用块
  processedHTML = processedHTML.replace(
    /<blockquote>/g,
    '<blockquote style="margin: 16px 0; padding: 10px 20px; border-left: 4px solid #ddd; background-color: #f9f9f9; font-style: italic;">',
  );

  // 6. 处理链接 - 确保兼容性
  processedHTML = processedHTML.replace(/<a\s+href="([^"]*)"[^>]*>/g, '<a href="$1" style="color: #0066cc; text-decoration: underline;">');

  // 7. 检查图片标签
  if (processedHTML.includes('<img')) {
    warnings.push('邮件中包含图片，建议使用绝对URL并测试不同客户端的显示效果');
  }

  // 8. 生成完整的邮件HTML结构
  const fullEmailHTML = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${subject}</title>
    <style type="text/css">
        /* 重置样式 */
        body, table, td, p, a, li, blockquote {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
        }
        img {
            -ms-interpolation-mode: bicubic;
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
        }
        
        /* 主体样式 */
        body {
            margin: 0 !important;
            padding: 0 !important;
            background-color: #ffffff;
            font-family: Arial, sans-serif;
            font-size: 14px;
            line-height: 1.5;
            color: #333333;
        }
        
        /* 容器样式 */
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
        }
        
        /* Outlook特定样式 */
        table[class="body"] {
            background-color: #ffffff;
            width: 100%;
        }
    </style>
    <!--[if gte mso 9]>
    <style type="text/css">
        li {
            text-indent: -1em;
        }
    </style>
    <![endif]-->
</head>
<body>
    <table class="body" role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
            <td>
                <div class="email-container">
                    ${processedHTML}
                </div>
            </td>
        </tr>
    </table>
</body>
</html>`;

  return { html: fullEmailHTML, warnings };
};
