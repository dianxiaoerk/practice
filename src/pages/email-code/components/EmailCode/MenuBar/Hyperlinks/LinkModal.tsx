import { FC, useEffect } from 'react';
import { Checkbox, Form, Input, message, Image } from '@antd';
import { Modal } from '@antd';
import styles from './index.less';
import { ExternalLink } from 'lucide-react';
import { EmailCodeProps } from '../../index';
import { EditorConfig, generateNextKey } from '../../configs';
import { LinkParams } from '@/pages/email-code/components/EmailCode/MenuBar/type';

export enum EMAIL_LINK_TYPE {
  TEXT = 'text',
  IMAGE = 'image',
  BUTTON = 'button',
}

export interface LinkFormValues {
  displayText?: string;
  href?: string;
  type: EMAIL_LINK_TYPE;
  formValues?: Record<string, any>;
  /** 节点属性 */
  nodeAttrs?: Record<string, any>;
  key?: string;
}

type LinkModalProps = {
  visible: boolean;
  onCancel: () => void;
  initialValues?: LinkFormValues;
} & Pick<EmailCodeProps, 'paramConfigs'> &
  Pick<EditorConfig, 'editor' | 'editorState'>;

export const LinkModal: FC<LinkModalProps> = ({ visible, onCancel, initialValues, editor, paramConfigs = {} }) => {
  const [form] = Form.useForm<LinkFormValues>();
  const { onParamsChange, links } = paramConfigs;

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
    const formValues = form?.getFieldsValue(true);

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

    // 重构表单数据结构：将核心字段和扩展字段分离
    const { displayText, url, enableTracking, shortUrl } = formValues;
    const href = enableTracking ? shortUrl : url;
    const values: LinkFormValues = {
      displayText,
      href: href, // 优先使用 href，fallback 到 url
      type: initialValues?.type || EMAIL_LINK_TYPE.TEXT,
      formValues,
    };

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
  const buildLinkAttributes = (values: LinkFormValues, type: EMAIL_LINK_TYPE, key: string = '') => {
    const { href, formValues = {} } = values;

    if (type === EMAIL_LINK_TYPE.BUTTON) {
      return {
        href,
        formValues,
        key,
      };
    }

    // 对于文本和图片链接，处理追踪相关逻辑
    const { enableTracking, shortUrl } = formValues;
    return {
      href: enableTracking && shortUrl ? shortUrl : href,
      formValues,
      key,
    };
  };

  /**
   * 生成图片链接的HTML字符串
   */
  const generateImageLinkHTML = (linkAttributes: any, imageSrc: string, key: string) => {
    const { href, target } = linkAttributes;

    return `<a href="${href}" target="${target}" data-key="${key}"><img src="${imageSrc}"  class="custom-image" /></a>`;
  };

  /**
   * 处理编辑现有链接
   */
  const handleEditExistingLink = (linkAttributes: any, values: LinkFormValues, selection: any) => {
    const { displayText, formValues = {} } = values;
    const { from, to } = selection;
    const key = linkAttributes?.key;
    onParamsChange?.(key, formValues as LinkParams, 'edit');

    // 更新链接属性 - 只存储基础属性和 key
    const attributesToUpdate = {
      href: linkAttributes.href,
      target: linkAttributes.target,
      key: key,
    };

    editor.chain().focus().updateAttributes('link', attributesToUpdate).run();

    // 如果显示文本有变化，更新文本内容
    const currentText = editor.state.doc.textBetween(from, to, '');
    if (displayText && displayText !== currentText) {
      editor.chain().focus().setTextSelection({ from, to }).deleteSelection().insertContent(displayText).run();
    }
  };

  /**
   * 处理插入新的图片链接
   */
  const handleInsertImageLink = (linkAttributes: any, values: LinkFormValues) => {
    const { formValues = {} } = values;
    // 从 nodeAttrs 中获取图片源，这是图片属性的正确位置
    const imageSrc = initialValues?.nodeAttrs?.src || formValues.imgSrc || '';

    // 生成唯一 key 并存储 extra 参数到外部
    const key = generateNextKey(links);

    const linkHTML = generateImageLinkHTML(linkAttributes, imageSrc, key);

    onParamsChange?.(
      key,
      {
        ...formValues,
        key,
      },
      'add',
    );

    // 删除当前图片，然后插入带链接的图片
    editor.chain().focus().deleteSelection().insertContent(linkHTML).run();
  };

  /**
   * 处理插入新的文本链接
   */
  const handleInsertTextLink = (linkAttributes: any, values: LinkFormValues, selection: any) => {
    const { displayText, formValues = {} } = values;
    const { from } = selection;

    // 生成唯一 key
    const key = generateNextKey(links);
    onParamsChange?.(
      key,
      {
        ...formValues,
        key,
      },
      'add',
    );

    // 准备链接属性 - 只存储基础属性和 key
    const linkAttrs = {
      href: linkAttributes.href,
      target: linkAttributes.target,
      key: key,
    };

    if (displayText) {
      // 如果有显示文本，先插入文本再设置链接
      editor
        .chain()
        .focus()
        .insertContent(displayText)
        .setTextSelection({ from: from, to: from + displayText.length })
        .setLink(linkAttrs)
        .run();
    } else {
      // 直接对选中内容设置链接
      editor.chain().focus().setLink(linkAttrs).run();
    }
  };

  /**
   * 处理按钮链接设置
   */
  const handleInsertButtonLink = (_: any, values: LinkFormValues) => {
    const { href, formValues = {} } = values;

    // 检查当前是否选中了按钮
    const isButtonSelected = editor.isActive('customButton');

    if (isButtonSelected) {
      // 生成唯一 key 并存储 extra 参数到外部
      const key = generateNextKey(links);
      onParamsChange?.(key, { ...formValues, key }, 'add');

      // 更新现有按钮的链接属性，只存储 href 和 key
      editor
        .chain()
        .focus()
        .updateAttributes('customButton', {
          href,
          key: key,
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
      const linkAttributes = buildLinkAttributes(values, initialValues?.type || EMAIL_LINK_TYPE.TEXT, initialValues?.key);
      // 3. 根据编辑模式处理
      if (initialValues?.key) {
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
            <Image src={initialValues?.nodeAttrs?.src} width={100} preview={false} />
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
    const buttonAttrs = initialValues?.nodeAttrs || {};

    return (
      <>
        <Form.Item label="显示为：">
          {/* 显示当前按钮的样式预览 */}
          <div
            style={{
              display: 'inline-block',
              padding: '8px 16px',
              backgroundColor: buttonAttrs.backgroundColor || '#1890ff',
              color: buttonAttrs.color || '#ffffff',
              borderRadius: buttonAttrs.borderRadius || '4px',
              border: `2px solid ${buttonAttrs.borderColor || buttonAttrs.backgroundColor || '#1890ff'}`,
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            {buttonAttrs.text || '按钮'}
          </div>
        </Form.Item>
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
      title={initialValues?.href ? '编辑超链接' : '插入超链接'}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="保存"
      cancelText="取消"
      width={500}
      className={styles.modalWrapper}
    >
      <Form form={form} labelCol={{ span: 4 }} wrapperCol={{ span: 18 }} initialValues={{ ...initialValues?.formValues }}>
        {initialValues?.type === EMAIL_LINK_TYPE.BUTTON ? <ButtonForm /> : <ImgTextForm />}
      </Form>
    </Modal>
  );
};
