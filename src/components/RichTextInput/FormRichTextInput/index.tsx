import { Form, FormItemProps } from '@antd';
import { RichTextInput, RichTextInputProps } from '..';
import { memo } from 'react';

export interface FormRichTextInputProps extends FormItemProps {
  richTextProps?: Partial<RichTextInputProps>;
}
export * from './FormTemplateRichTextInput';

export const FormRichTextInput = memo(({ richTextProps = {}, required = false, ...props }: FormRichTextInputProps) => {
  const { placeholder } = richTextProps;
  const rules = [
    {
      required,
      message: placeholder,
    },
  ];
  return (
    <Form.Item {...props} rules={rules} required={false}>
      <RichTextInput {...richTextProps} />
    </Form.Item>
  );
});

FormRichTextInput.displayName = 'FormRichTextInput';
