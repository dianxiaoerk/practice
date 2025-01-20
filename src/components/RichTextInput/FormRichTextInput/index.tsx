import { Form, FormItemProps } from '@antd';
import { RichTextInput, RichTextInputProps } from '..';
import { memo } from 'react';

interface FormRichTextInputProps extends FormItemProps {
  richTextProps?: Partial<RichTextInputProps>;
}

export const FormRichTextInput = memo(({ richTextProps = {}, ...props }: FormRichTextInputProps) => {
  return (
    <Form.Item {...props}>
      <RichTextInput {...richTextProps} />
    </Form.Item>
  );
});

FormRichTextInput.displayName = 'FormRichTextInput';
