import { withErrorHandling } from '../utils';

export enum TemplateSegmentType {
  TEXT = 'text',
  VARIABLE = 'variable',
}

interface TemplateSegment {
  type: TemplateSegmentType;
  content: string;
  key?: string;
}

/**
 * 解析模板字符串，将其转换为可渲染的数组
 * @example
 * parseTemplate('姓名：${name}，年龄：${age}岁')
 * // 返回：[
 * //   { type: TemplateSegmentType.TEXT, content: '姓名：' },
 * //   { type: TemplateSegmentType.VARIABLE, content: '${name}', key: 'name' },
 * //   { type: TemplateSegmentType.TEXT, content: '，年龄：' },
 * //   { type: TemplateSegmentType.VARIABLE, content: '${age}', key: 'age' },
 * //   { type: TemplateSegmentType.TEXT, content: '岁' }
 * // ]
 */
export const parseTemplate = withErrorHandling((template: string): TemplateSegment[] => {
  if (!template)
    return [
      {
        type: TemplateSegmentType.VARIABLE,
        content: '',
        key: 'content',
      },
    ];

  const segments: TemplateSegment[] = [];
  const regex = /\${([^}]+)}/g;
  let lastIndex = 0;

  template.replace(regex, (match, key, offset) => {
    // 添加变量前的文本
    if (offset > lastIndex) {
      segments.push({
        type: TemplateSegmentType.TEXT,
        content: template.slice(lastIndex, offset),
      });
    }

    // 添加变量
    segments.push({
      type: TemplateSegmentType.VARIABLE,
      content: match,
      key,
    });

    lastIndex = offset + match.length;
    return match;
  });

  // 添加剩余的文本
  if (lastIndex < template.length) {
    segments.push({
      type: TemplateSegmentType.TEXT,
      content: template.slice(lastIndex),
    });
  }

  return segments;
}, '模板解析失败');
