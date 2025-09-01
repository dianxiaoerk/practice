import { FC, useEffect } from 'react';
import { Checkbox, Form, Input, message, Image } from '@antd';
import { Modal } from '@antd';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';
import { ExternalLink } from 'lucide-react';

export enum EMAIL_LINK_TYPE {
  TEXT = 'text',
  IMAGE = 'image',
  BUTTON = 'button',
}

export interface LinkFormValues {
  displayText?: string;
  href: string;
  enableTracking: boolean;
  url: string;
  type: EMAIL_LINK_TYPE;
  shortUrl?: string;
  // 图片链接专用
  imgSrc?: string;
}

interface LinkModalProps {
  visible: boolean;
  onCancel: () => void;
  initialValues?: LinkFormValues;
}

export const LinkModal: FC<LinkModalProps> = ({ visible, onCancel, initialValues }) => {
  const [form] = Form.useForm<LinkFormValues>();
  const { editor } = useEmailCodeContext();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        return;
      }
      // 新建模式时不需要在这里设置初始值，因为已经在 Hyperlinks 组件中通过 initialValues 传递了
      form.resetFields();
    }
  }, [visible, initialValues, form, editor]);

  /**
   * 验证表单数据并准备基础数据
   */
  const validateAndPrepareData = async () => {
    await form.validateFields();
    const values = form?.getFieldsValue(true);

    if (!editor) {
      message.error('编辑器不可用');
      return null;
    }

    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    const isImageLink = initialValues?.type === EMAIL_LINK_TYPE.IMAGE;
    const isButtonLink = initialValues?.type === EMAIL_LINK_TYPE.BUTTON;

    if (!hasSelection && !isImageLink && !isButtonLink && !initialValues) {
      message.warning('请先选择要添加链接的文字、图片或按钮');
      return null;
    }

    // 对于按钮类型，检查是否真的选中了按钮
    if (isButtonLink && !editor.isActive('customButton')) {
      message.warning('请先选择一个按钮来设置链接');
      return null;
    }

    return {
      values,
      hasSelection,
      isImageLink,
      isButtonLink,
      selection: { from, to },
    };
  };

  /**
   * 构建链接属性对象
   */
  const buildLinkAttributes = (values: any, type: EMAIL_LINK_TYPE) => {
    if (type === EMAIL_LINK_TYPE.BUTTON) {
      const { tracking, url } = values;
      return {
        href: url,
        target: '_blank',
        tracking,
      };
    }
    const { enableTracking, shortUrl, url } = values;
    return {
      href: enableTracking && shortUrl ? shortUrl : url,
      target: '_blank',
      shortUrl: enableTracking ? shortUrl : null,
      url,
      enableTracking,
    };
  };

  /**
   * 生成图片链接的HTML字符串
   */
  const generateImageLinkHTML = (linkAttributes: any, imageSrc: string, displayText?: string) => {
    const shortUrlAttr = linkAttributes.shortUrl ? ` data-short-url="${linkAttributes.shortUrl}"` : '';
    return `<a href="${linkAttributes.href}" target="${linkAttributes.target}" data-url="${linkAttributes.url}" data-enable-tracking="${linkAttributes.enableTracking}"${shortUrlAttr}><img src="${imageSrc}" alt="${displayText || ''}" class="custom-image" /></a>`;
  };

  /**
   * 处理编辑现有链接
   */
  const handleEditExistingLink = (linkAttributes: any, values: any, selection: any) => {
    const { displayText } = values;
    const { from, to } = selection;

    // 更新链接属性
    editor.chain().focus().updateAttributes('link', linkAttributes).run();

    // 如果显示文本有变化，更新文本内容
    const currentText = editor.state.doc.textBetween(from, to, '');
    if (displayText && displayText !== currentText) {
      editor.chain().focus().insertContent(displayText).run();
    }
  };

  /**
   * 处理插入新的图片链接
   */
  const handleInsertImageLink = (linkAttributes: any, values: any) => {
    const { displayText, imgSrc } = values;
    const imageSrc = imgSrc || (initialValues as any)?.imgSrc || '';

    const linkHTML = generateImageLinkHTML(linkAttributes, imageSrc, displayText);

    // 删除当前图片，然后插入带链接的图片
    editor.chain().focus().deleteSelection().insertContent(linkHTML).run();
  };

  /**
   * 处理插入新的文本链接
   */
  const handleInsertTextLink = (linkAttributes: any, values: any, selection: any) => {
    const { displayText } = values;
    const { from } = selection;

    if (displayText) {
      // 如果有显示文本，先插入文本再设置链接
      editor
        .chain()
        .focus()
        .insertContent(displayText)
        .setTextSelection({ from: from, to: from + displayText.length })
        .setLink(linkAttributes)
        .run();
    } else {
      // 直接对选中内容设置链接
      editor.chain().focus().setLink(linkAttributes).run();
    }
  };

  /**
   * 处理按钮链接设置
   */
  const handleInsertButtonLink = (_: any, values: any) => {
    const { url, tracking } = values;

    // 检查当前是否选中了按钮
    const isButtonSelected = editor.isActive('customButton');

    if (isButtonSelected) {
      // 更新现有按钮的链接属性
      editor
        .chain()
        .focus()
        .updateAttributes('customButton', {
          href: url,
          tracking: tracking || false,
        })
        .run();
    } else {
      message.warning('请先选择一个按钮来设置链接');
      return;
    }
  };

  const handleOk = async () => {
    try {
      // 1. 验证并准备数据
      const preparedData = await validateAndPrepareData();
      if (!preparedData) return;

      const { values, isImageLink, isButtonLink, selection } = preparedData;

      // 2. 构建链接属性
      const linkAttributes = buildLinkAttributes(values, initialValues?.type || EMAIL_LINK_TYPE.TEXT);

      // 3. 根据编辑模式处理
      if (initialValues?.url) {
        // 编辑现有链接
        if (isButtonLink) {
          handleInsertButtonLink(linkAttributes, values);
        } else {
          handleEditExistingLink(linkAttributes, values, selection);
        }
      } else {
        // 插入新链接
        if (isButtonLink) {
          handleInsertButtonLink(linkAttributes, values);
        } else if (isImageLink) {
          handleInsertImageLink(linkAttributes, values);
        } else {
          handleInsertTextLink(linkAttributes, values, selection);
        }
      }

      message.success('链接设置成功');
      onCancel();
    } catch (error) {
      console.error('设置链接失败:', error);
    }
  };

  const ImgTextForm = () => {
    return (
      <>
        <Form.Item label="显示为：">
          {initialValues?.type === EMAIL_LINK_TYPE.TEXT ? (
            <Form.Item
              name="displayText"
              rules={[
                {
                  required: true,
                  message: '请输入',
                },
              ]}
            >
              <Input placeholder="请输入显示文本" />
            </Form.Item>
          ) : (
            <Image src={initialValues?.imgSrc} width={100} preview={false} />
          )}
        </Form.Item>

        <Form.Item label={'链接地址'} required>
          <Form.Item noStyle dependencies={['enableTracking']}>
            {({ getFieldValue }) => {
              const enableTracking = getFieldValue('enableTracking');
              return (
                <>
                  <div className={styles.linkWrapper}>
                    {enableTracking ? (
                      // 短链
                      <>
                        <Form.Item name="shortUrl" key={'shortUrl'}>
                          <Input />
                        </Form.Item>
                      </>
                    ) : (
                      // 原始链接
                      <Form.Item
                        name="url"
                        key={'url'}
                        rules={[
                          { required: true, message: '请输入链接地址' },
                          {
                            pattern: /^https?:\/\//,
                            message: '请输入有效的链接地址（http或https）',
                          },
                        ]}
                      >
                        <Input placeholder="https://example.com" />
                      </Form.Item>
                    )}
                    <ExternalLink size={18} />
                  </div>
                  <Form.Item name="enableTracking" valuePropName="checked">
                    <Checkbox checked={enableTracking}>点击监测并转为短链</Checkbox>
                  </Form.Item>
                </>
              );
            }}
          </Form.Item>
        </Form.Item>
      </>
    );
  };

  const ButtonForm = () => {
    return (
      <>
        <Form.Item label="显示为：">button</Form.Item>
        <Form.Item label={'链接地址'} required>
          <Form.Item
            name="url"
            key={'url'}
            rules={[
              { required: true, message: '请输入链接地址' },
              {
                pattern: /^https?:\/\//,
                message: '请输入有效的链接地址（http或https）',
              },
            ]}
          >
            <Input placeholder="https://example.com" />
          </Form.Item>
          <Form.Item name="tracking" valuePropName="checked">
            <Checkbox>追踪点击行为</Checkbox>
          </Form.Item>
        </Form.Item>
      </>
    );
  };

  return (
    <Modal
      title={initialValues?.url ? '编辑超链接' : '插入超链接'}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="保存"
      cancelText="取消"
      width={500}
      className={styles.modalWrapper}
    >
      <Form form={form} labelCol={{ span: 4 }} wrapperCol={{ span: 18 }} initialValues={initialValues}>
        {initialValues?.type === EMAIL_LINK_TYPE.BUTTON ? <ButtonForm /> : <ImgTextForm />}
      </Form>
    </Modal>
  );
};
