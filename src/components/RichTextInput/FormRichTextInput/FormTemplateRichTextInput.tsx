import { memo } from 'react';
import { FormRichTextInput, FormRichTextInputProps } from './index';

import styles from './index.less';
import { parseTemplate, TemplateSegmentType } from './utils';
import classNames from 'classnames';
import { LineMode } from '../types';

interface FormTemplateRichTextInputProps extends FormRichTextInputProps {
  template?: string;
}

export const FormTemplateRichTextInput = memo(({ template = '', name: namePath = [], ...props }: FormTemplateRichTextInputProps) => {
  const templateParsing = parseTemplate(template);
  // 找到第一个变量的索引
  const firstVariableIndex = templateParsing.findIndex((item) => item.type === TemplateSegmentType.VARIABLE);

  //是否是多行
  const isMultiLine = !template;

  return (
    <div className={classNames({ [styles.formTemplateRichTextInputWrapper as string]: !isMultiLine })}>
      {templateParsing.map((item, index) => {
        if (item.type === TemplateSegmentType.VARIABLE) {
          return (
            <FormRichTextInput
              key={`${item.key}-${index}`}
              {...props}
              name={[...namePath, item.key]}
              required={true}
              richTextProps={{
                ...props.richTextProps,
                autofocus: index === firstVariableIndex,
                lineMode: isMultiLine ? LineMode.MULTI : LineMode.SINGLE,
              }}
            />
          );
        }
        return <span key={`text-${index}`}>{item.content}</span>;
      })}
    </div>
  );
});
