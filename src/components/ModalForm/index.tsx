import { Form, FormProps, Modal, ModalProps } from '@antd';
import { FC, PropsWithChildren, useCallback, useEffect, useState } from 'react';
import styles from './index.less';

interface ValidateErrorEntity {
  values: Record<string, any>;
  errorFields: { name: (string | number)[]; errors: string[] }[];
  outOfDate: boolean;
}

type CommonModalProps = Omit<Pick<ModalProps, 'open' | 'afterOpenChange' | 'title' | 'onOk' | 'onCancel'>, 'onCancel'> & {
  onCancel?: () => void;
};

type ModalFormProps = PropsWithChildren &
  CommonModalProps & {
    modalProps?: Omit<ModalProps, keyof CommonModalProps | 'confirmLoading'>;
    formProps?: FormProps;
    /** 是否在关闭时重置表单 */
    resetOnClose?: boolean;
    /** 是否在提交成功后自动关闭 */
    autoClose?: boolean;
    /** 提交失败时的回调 */
    onError?: (error: ValidateErrorEntity) => void;
  };

export const ModalForm: FC<ModalFormProps> = ({
  open,
  afterOpenChange,
  title,
  onOk,
  onCancel,
  modalProps,
  formProps,
  children,
  resetOnClose = true,
  autoClose = true,
  onError,
}) => {
  const [form] = Form.useForm(formProps?.form);
  const [confirmLoading, setConfirmLoading] = useState(false);

  // 监听 open 状态，处理表单重置
  useEffect(() => {
    if (!open && resetOnClose) {
      form.resetFields();
    }
  }, [open, form, resetOnClose]);

  const handleOk = useCallback(async () => {
    try {
      setConfirmLoading(true);
      const data = await form.validateFields();
      await onOk?.(data);
      if (autoClose) {
        onCancel?.();
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error('Unexpected error:', error);
      } else {
        onError?.(error as ValidateErrorEntity);
        // 如果没有提供 onError 回调，则在控制台输出错误
        if (!onError) {
          console.error('Form validation failed:', (error as ValidateErrorEntity).errorFields);
        }
      }
    } finally {
      setConfirmLoading(false);
    }
  }, [form, onOk, onCancel, autoClose, onError]);

  const handleCancel = useCallback(() => {
    if (resetOnClose) {
      form.resetFields();
    }
    onCancel?.();
  }, [form, onCancel, resetOnClose]);

  return (
    <Modal
      open={open}
      afterOpenChange={afterOpenChange}
      title={title}
      onCancel={handleCancel as ModalProps['onCancel']}
      confirmLoading={confirmLoading}
      onOk={handleOk}
      maskClosable={false}
      destroyOnClose
      wrapClassName={styles.modalFormWrapper}
      {...modalProps}
    >
      <Form form={form} layout="vertical" {...formProps}>
        {children}
      </Form>
    </Modal>
  );
};
