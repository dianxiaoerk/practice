import { FC, useState, useEffect } from 'react';
import { useFocusIdx, useBlock } from 'easy-email-editor';
import { AdvancedType, BasicType } from 'easy-email-core';
import {
  FontFamily,
  FontSize,
  FontWeight,
  LineHeight,
  Color,
  BackgroundColor,
  TextAreaField,
  Height,
  Padding,
  ContainerBackgroundColor,
  LetterSpacing,
  TextDecoration,
  Align,
  FontStyle,
  ClassName,
  Border,
  Link,
  Width,
  ImageUploader,
  Background,
  SwitchField,
  VerticalAlign,
  BorderRadius,
  IconSize,
  Mode,
  HeroMode,
  BackgroundPosition,
  BackgroundSize,
} from './components';
import { Collapse, Grid } from '@arco-design/web-react';
import { attributesGridRowProps } from './components/configs';
import styles from './components/index.less';

// 页面配置面板
const PagePanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const pageData = focusBlock.data?.value || {};
  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    'font-family': pageData['font-family'] || '-apple-system',
    'font-size': pageData['font-size'] || '14',
    'line-height': pageData['line-height'] || '1.7',
    'font-weight': pageData['font-weight'] || '400',
    'text-color': pageData['text-color'] || '#000000', // 使用 text-color
    'background-color': attributes['background-color'] || '#ffffff',
    'content-background-color': pageData['content-background-color'] || '#ffffff',
    'user-style': pageData['user-style'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      'font-family': pageData['font-family'] || '-apple-system',
      'font-size': pageData['font-size'] || '14',
      'line-height': pageData['line-height'] || '1.7',
      'font-weight': pageData['font-weight'] || '400',
      'text-color': pageData['text-color'] || '#000000', // 使用 text-color
      'background-color': attributes['background-color'] || '#ffffff',
      'content-background-color': pageData['content-background-color'] || '#ffffff',
      'user-style': pageData['user-style'] || '',
    });
  }, [focusBlock]);

  const updatePageData = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      data: {
        ...focusBlock.data,
        value: {
          ...pageData,
          [key]: value,
        },
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string, isAttribute = false) => {
    if (isAttribute) {
      updateAttributes(key, value);
    } else {
      updatePageData(key, value);
    }
  };

  return (
    <div className={styles.attributePanelContent}>
      <Collapse defaultActiveKey={['theme']}>
        <Collapse.Item name="theme" header="Theme Setting" contentStyle={{ padding: '16px' }}>
          {/* 字体设置 - 使用原子组件，可以自由布局 */}
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontFamily
                value={localValues['font-family']}
                onChange={(value) => handleLocalChange('font-family', value)}
                onBlur={(value) => handleBlur('font-family', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontSize
                value={localValues['font-size']}
                onChange={(value) => handleLocalChange('font-size', value)}
                onBlur={(value) => handleBlur('font-size', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <LineHeight
                value={localValues['line-height']}
                onChange={(value) => handleLocalChange('line-height', value)}
                onBlur={(value) => handleBlur('line-height', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontWeight
                value={localValues['font-weight']}
                onChange={(value) => handleLocalChange('font-weight', value)}
                onBlur={(value) => handleBlur('font-weight', value)}
              />
            </Grid.Col>
          </Grid.Row>

          {/* 颜色设置 */}
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Color
                label="Text color"
                value={localValues['text-color']}
                onChange={(value) => handleLocalChange('text-color', value)}
                onBlur={(value) => handleBlur('text-color', value)}
                onColorChange={(value) => handleBlur('text-color', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <BackgroundColor
                label="Background"
                value={localValues['background-color']}
                onChange={(value) => handleLocalChange('background-color', value)}
                onBlur={(value) => handleBlur('background-color', value, true)}
                onColorChange={(value) => handleBlur('background-color', value, true)}
              />
            </Grid.Col>
          </Grid.Row>

          {/* Content background */}
          <div className={styles.panelSection}>
            <BackgroundColor
              label="Content background"
              value={localValues['content-background-color']}
              onChange={(value) => handleLocalChange('content-background-color', value)}
              onBlur={(value) => handleBlur('content-background-color', value)}
              onColorChange={(value) => handleBlur('content-background-color', value)}
            />
          </div>

          {/* User style */}
          <TextAreaField
            label="User style"
            value={localValues['user-style']}
            onChange={(value) => handleLocalChange('user-style', value)}
            onBlur={(value) => handleBlur('user-style', value)}
            placeholder="/* 自定义 CSS 样式 */"
            monospace
          />

          {/*/!* TODO: Import font 功能待实现 *!/*/}
          {/*<div style={{ marginBottom: 10 }}>*/}
          {/*  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>*/}
          {/*    <span style={{ fontSize: '12px', color: '#666' }}>Import font</span>*/}
          {/*    <span*/}
          {/*      style={{*/}
          {/*        width: '16px',*/}
          {/*        height: '16px',*/}
          {/*        borderRadius: '50%',*/}
          {/*        background: '#d9d9d9',*/}
          {/*        display: 'flex',*/}
          {/*        alignItems: 'center',*/}
          {/*        justifyContent: 'center',*/}
          {/*        fontSize: '10px',*/}
          {/*        color: '#666',*/}
          {/*      }}*/}
          {/*    >*/}
          {/*      ?*/}
          {/*    </span>*/}
          {/*    <button*/}
          {/*      style={{*/}
          {/*        marginLeft: 'auto',*/}
          {/*        width: '32px',*/}
          {/*        height: '32px',*/}
          {/*        border: '1px solid #d9d9d9',*/}
          {/*        borderRadius: '4px',*/}
          {/*        background: '#fafafa',*/}
          {/*        cursor: 'pointer',*/}
          {/*        display: 'flex',*/}
          {/*        alignItems: 'center',*/}
          {/*        justifyContent: 'center',*/}
          {/*        fontSize: '18px',*/}
          {/*        color: '#999',*/}
          {/*      }}*/}
          {/*    >*/}
          {/*      +*/}
          {/*    </button>*/}
          {/*  </div>*/}
          {/*  <div style={{ fontSize: '12px', color: '#999', textAlign: 'center', padding: '20px' }}>Import font 功能待完善</div>*/}
          {/*</div>*/}
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// 文本配置面板
const TextPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Dimension
    height: attributes.height || '',
    'padding-top': attributes['padding-top'] || '0',
    'padding-bottom': attributes['padding-bottom'] || '0',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',

    // Color
    color: attributes.color || '#000000',
    'container-background-color': attributes['container-background-color'] || 'transparent',

    // Typography
    'font-family': attributes['font-family'] || '-apple-system',
    'font-size': attributes['font-size'] || '14px',
    'line-height': attributes['line-height'] || '1',
    'letter-spacing': attributes['letter-spacing'] || '0',
    'text-decoration': attributes['text-decoration'] || 'none',
    'font-weight': attributes['font-weight'] || '400',
    align: attributes.align || 'left',
    'font-style': attributes['font-style'] || 'normal',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      height: attributes.height || '',
      'padding-top': attributes['padding-top'] || '0',
      'padding-bottom': attributes['padding-bottom'] || '0',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      color: attributes.color || '#000000',
      'container-background-color': attributes['container-background-color'] || 'transparent',
      'font-family': attributes['font-family'] || '-apple-system',
      'font-size': attributes['font-size'] || '14px',
      'line-height': attributes['line-height'] || '1',
      'letter-spacing': attributes['letter-spacing'] || '0',
      'text-decoration': attributes['text-decoration'] || 'none',
      'font-weight': attributes['font-weight'] || '400',
      align: attributes.align || 'left',
      'font-style': attributes['font-style'] || 'normal',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string) => {
    updateAttributes(key, value);
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['0', '1', '2', '4']}>
        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <Height
              value={localValues.height}
              onChange={(value) => handleLocalChange('height', value)}
              onBlur={(value) => handleBlur('height', value)}
            />
          </div>
          <Padding
            top={localValues['padding-top']}
            bottom={localValues['padding-bottom']}
            left={localValues['padding-left']}
            right={localValues['padding-right']}
            showResetAll
            onTopChange={(value) => handleLocalChange('padding-top', value)}
            onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
            onLeftChange={(value) => handleLocalChange('padding-left', value)}
            onRightChange={(value) => handleLocalChange('padding-right', value)}
            onTopBlur={(value) => handleBlur('padding-top', value)}
            onBottomBlur={(value) => handleBlur('padding-bottom', value)}
            onLeftBlur={(value) => handleBlur('padding-left', value)}
            onRightBlur={(value) => handleBlur('padding-right', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="1" header="Color" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Color
                value={localValues.color}
                onChange={(value) => handleLocalChange('color', value)}
                onBlur={(value) => handleBlur('color', value)}
                onColorChange={(value) => handleBlur('color', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <ContainerBackgroundColor
                title="Background color"
                value={localValues['container-background-color']}
                onChange={(value) => handleLocalChange('container-background-color', value)}
                onBlur={(value) => handleBlur('container-background-color', value)}
                onColorChange={(value) => handleBlur('container-background-color', value)}
              />
            </Grid.Col>
          </Grid.Row>
        </Collapse.Item>

        <Collapse.Item name="2" header="Typography" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontFamily
                value={localValues['font-family']}
                onChange={(value) => handleLocalChange('font-family', value)}
                onBlur={(value) => handleBlur('font-family', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontSize
                value={localValues['font-size']}
                onChange={(value) => handleLocalChange('font-size', value)}
                onBlur={(value) => handleBlur('font-size', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <LineHeight
                value={localValues['line-height']}
                onChange={(value) => handleLocalChange('line-height', value)}
                onBlur={(value) => handleBlur('line-height', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <LetterSpacing
                value={localValues['letter-spacing']}
                onChange={(value) => handleLocalChange('letter-spacing', value)}
                onBlur={(value) => handleBlur('letter-spacing', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <TextDecoration
                value={localValues['text-decoration']}
                onChange={(value) => handleLocalChange('text-decoration', value)}
                onBlur={(value) => handleBlur('text-decoration', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontWeight
                value={localValues['font-weight']}
                onChange={(value) => handleLocalChange('font-weight', value)}
                onBlur={(value) => handleBlur('font-weight', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginBottom: '16px' }}>
            <Align value={localValues.align} onChange={(value) => handleLocalChange('align', value)} onBlur={(value) => handleBlur('align', value)} />
          </div>

          <FontStyle
            value={localValues['font-style']}
            onChange={(value) => handleLocalChange('font-style', value)}
            onBlur={(value) => handleBlur('font-style', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// 按钮配置面板
const ButtonPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const buttonData = focusBlock.data?.value || {};
  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Content
    content: buttonData.content || 'Button Text',
    href: buttonData.href || '',
    target: buttonData.target || '_blank',

    // Dimension
    width: attributes.width || '',
    'font-weight': attributes['font-weight'] || '400',
    'padding-top': attributes['padding-top'] || '10px',
    'padding-bottom': attributes['padding-bottom'] || '10px',
    'padding-left': attributes['padding-left'] || '25px',
    'padding-right': attributes['padding-right'] || '25px',
    'inner-padding-top': attributes['inner-padding-top'] || '0',
    'inner-padding-bottom': attributes['inner-padding-bottom'] || '0',
    'inner-padding-left': attributes['inner-padding-left'] || '0',
    'inner-padding-right': attributes['inner-padding-right'] || '0',

    // Color
    color: attributes.color || '#ffffff',
    'background-color': attributes['background-color'] || '#1890ff',
    'container-background-color': attributes['container-background-color'] || 'transparent',

    // Typography
    'font-family': attributes['font-family'] || '-apple-system',
    'font-size': attributes['font-size'] || '14px',
    'line-height': attributes['line-height'] || '1.4',
    'letter-spacing': attributes['letter-spacing'] || '0',
    'text-decoration': attributes['text-decoration'] || 'none',
    align: attributes.align || 'center',
    'font-style': attributes['font-style'] || 'normal',

    // Border
    'border-width': attributes['border-width'] || '0',
    'border-style': attributes['border-style'] || 'none',
    'border-color': attributes['border-color'] || '#000000',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      content: buttonData.content || 'Button Text',
      href: buttonData.href || '',
      target: buttonData.target || '_blank',
      width: attributes.width || '',
      'font-weight': attributes['font-weight'] || '400',
      'padding-top': attributes['padding-top'] || '10px',
      'padding-bottom': attributes['padding-bottom'] || '10px',
      'padding-left': attributes['padding-left'] || '25px',
      'padding-right': attributes['padding-right'] || '25px',
      'inner-padding-top': attributes['inner-padding-top'] || '0',
      'inner-padding-bottom': attributes['inner-padding-bottom'] || '0',
      'inner-padding-left': attributes['inner-padding-left'] || '0',
      'inner-padding-right': attributes['inner-padding-right'] || '0',
      color: attributes.color || '#ffffff',
      'background-color': attributes['background-color'] || '#1890ff',
      'container-background-color': attributes['container-background-color'] || 'transparent',
      'font-family': attributes['font-family'] || '-apple-system',
      'font-size': attributes['font-size'] || '14px',
      'line-height': attributes['line-height'] || '1.4',
      'letter-spacing': attributes['letter-spacing'] || '0',
      'text-decoration': attributes['text-decoration'] || 'none',
      align: attributes.align || 'center',
      'font-style': attributes['font-style'] || 'normal',
      'border-width': attributes['border-width'] || '0',
      'border-style': attributes['border-style'] || 'none',
      'border-color': attributes['border-color'] || '#000000',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateButtonData = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      data: {
        ...focusBlock.data,
        value: {
          ...buttonData,
          [key]: value,
        },
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string, isData = false) => {
    if (isData) {
      updateButtonData(key, value);
    } else {
      updateAttributes(key, value);
    }
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['-1', '0', '1', '2', '3', '4']}>
        <Collapse.Item name="-1" header="Setting" contentStyle={{ padding: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <TextAreaField
              label="Content"
              value={localValues.content}
              onChange={(value) => handleLocalChange('content', value)}
              onBlur={(value) => handleBlur('content', value, true)}
              placeholder="Button Text"
              minHeight="60px"
            />
          </div>
          <Link
            href={localValues.href}
            target={localValues.target}
            onHrefChange={(value) => handleLocalChange('href', value)}
            onTargetChange={(value) => handleLocalChange('target', value)}
            onHrefBlur={(value) => handleBlur('href', value, true)}
            onTargetBlur={(value) => handleBlur('target', value, true)}
          />
        </Collapse.Item>

        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Width
                value={localValues.width}
                onChange={(value) => handleLocalChange('width', value)}
                onBlur={(value) => handleBlur('width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontWeight
                label="Font Weight"
                value={localValues['font-weight']}
                onChange={(value) => handleLocalChange('font-weight', value)}
                onBlur={(value) => handleBlur('font-weight', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div className={styles.panelSection}>
            <div className={styles.sectionTitle}>Padding</div>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              showResetAll
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>

          <div className={styles.sectionTitle}>Inner Padding</div>
          <Padding
            top={localValues['inner-padding-top']}
            bottom={localValues['inner-padding-bottom']}
            left={localValues['inner-padding-left']}
            right={localValues['inner-padding-right']}
            onTopChange={(value) => handleLocalChange('inner-padding-top', value)}
            onBottomChange={(value) => handleLocalChange('inner-padding-bottom', value)}
            onLeftChange={(value) => handleLocalChange('inner-padding-left', value)}
            onRightChange={(value) => handleLocalChange('inner-padding-right', value)}
            onTopBlur={(value) => handleBlur('inner-padding-top', value)}
            onBottomBlur={(value) => handleBlur('inner-padding-bottom', value)}
            onLeftBlur={(value) => handleBlur('inner-padding-left', value)}
            onRightBlur={(value) => handleBlur('inner-padding-right', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="1" header="Color" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Color
                label="Text color"
                value={localValues.color}
                onChange={(value) => handleLocalChange('color', value)}
                onBlur={(value) => handleBlur('color', value)}
                onColorChange={(value) => handleBlur('color', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <BackgroundColor
                label="Button color"
                value={localValues['background-color']}
                onChange={(value) => handleLocalChange('background-color', value)}
                onBlur={(value) => handleBlur('background-color', value)}
                onColorChange={(value) => handleBlur('background-color', value)}
              />
            </Grid.Col>
          </Grid.Row>
          <div style={{ marginBottom: '16px' }}>
            <ContainerBackgroundColor
              title="Background color"
              value={localValues['container-background-color']}
              onChange={(value) => handleLocalChange('container-background-color', value)}
              onBlur={(value) => handleBlur('container-background-color', value)}
              onColorChange={(value) => handleBlur('container-background-color', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="2" header="Typography" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontFamily
                value={localValues['font-family']}
                onChange={(value) => handleLocalChange('font-family', value)}
                onBlur={(value) => handleBlur('font-family', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontSize
                value={localValues['font-size']}
                onChange={(value) => handleLocalChange('font-size', value)}
                onBlur={(value) => handleBlur('font-size', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontWeight
                value={localValues['font-weight']}
                onChange={(value) => handleLocalChange('font-weight', value)}
                onBlur={(value) => handleBlur('font-weight', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <LineHeight
                value={localValues['line-height']}
                onChange={(value) => handleLocalChange('line-height', value)}
                onBlur={(value) => handleBlur('line-height', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <TextDecoration
                value={localValues['text-decoration']}
                onChange={(value) => handleLocalChange('text-decoration', value)}
                onBlur={(value) => handleBlur('text-decoration', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <LetterSpacing
                value={localValues['letter-spacing']}
                onChange={(value) => handleLocalChange('letter-spacing', value)}
                onBlur={(value) => handleBlur('letter-spacing', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginBottom: '16px' }}>
            <Align value={localValues.align} onChange={(value) => handleLocalChange('align', value)} onBlur={(value) => handleBlur('align', value)} />
          </div>

          <FontStyle
            value={localValues['font-style']}
            onChange={(value) => handleLocalChange('font-style', value)}
            onBlur={(value) => handleBlur('font-style', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="3" header="Border" contentStyle={{ padding: '16px' }}>
          <Border
            borderWidth={localValues['border-width']}
            borderStyle={localValues['border-style']}
            borderColor={localValues['border-color']}
            onWidthChange={(value) => handleLocalChange('border-width', value)}
            onStyleChange={(value) => handleLocalChange('border-style', value)}
            onColorChange={(value) => handleLocalChange('border-color', value)}
            onWidthBlur={(value) => handleBlur('border-width', value)}
            onStyleBlur={(value) => handleBlur('border-style', value)}
            onColorBlur={(value) => handleBlur('border-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// 图片配置面板
const ImagePanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const imageData = focusBlock.data?.value || {};
  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Setting
    src: attributes.src || '',
    'container-background-color': attributes['container-background-color'] || 'transparent',
    'fluid-on-mobile': attributes['fluid-on-mobile'] || false,

    // Dimension
    width: attributes.width || '',
    height: attributes.height || '',
    'padding-top': attributes['padding-top'] || '0',
    'padding-bottom': attributes['padding-bottom'] || '0',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',
    align: attributes.align || 'center',

    // Link
    href: imageData.href || '',
    target: imageData.target || '_blank',

    // Border
    'border-width': attributes['border-width'] || '0',
    'border-style': attributes['border-style'] || 'none',
    'border-color': attributes['border-color'] || '#000000',

    // Extra
    title: attributes.title || '',
    alt: attributes.alt || '',
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      src: attributes.src || '',
      'container-background-color': attributes['container-background-color'] || 'transparent',
      'fluid-on-mobile': attributes['fluid-on-mobile'] || false,
      width: attributes.width || '',
      height: attributes.height || '',
      'padding-top': attributes['padding-top'] || '0',
      'padding-bottom': attributes['padding-bottom'] || '0',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      align: attributes.align || 'center',
      href: imageData.href || '',
      target: imageData.target || '_blank',
      'border-width': attributes['border-width'] || '0',
      'border-style': attributes['border-style'] || 'none',
      'border-color': attributes['border-color'] || '#000000',
      title: attributes.title || '',
      alt: attributes.alt || '',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateImageData = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      data: {
        ...focusBlock.data,
        value: {
          ...imageData,
          [key]: value,
        },
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string | boolean) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string | boolean, isData = false) => {
    if (isData) {
      updateImageData(key, value);
    } else {
      updateAttributes(key, value);
    }
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['1', '0', '2', '3', '4']}>
        <Collapse.Item name="1" header="Setting" contentStyle={{ padding: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <ImageUploader
              label="Image source"
              value={localValues.src}
              onChange={(value) => handleLocalChange('src', value)}
              onBlur={(value) => handleBlur('src', value)}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <ContainerBackgroundColor
              title="Background color"
              value={localValues['container-background-color']}
              onChange={(value) => handleLocalChange('container-background-color', value)}
              onBlur={(value) => handleBlur('container-background-color', value)}
              onColorChange={(value) => handleBlur('container-background-color', value)}
            />
          </div>

          <div className={styles.checkboxField}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={Boolean(localValues['fluid-on-mobile'])}
                onChange={(e) => {
                  const value = e.target.checked;
                  handleLocalChange('fluid-on-mobile', value);
                  handleBlur('fluid-on-mobile', value ? 'true' : '');
                }}
                className={styles.attributeCheckbox}
              />
              Full width on mobile
            </label>
          </div>
        </Collapse.Item>

        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Width
                value={localValues.width}
                onChange={(value) => handleLocalChange('width', value)}
                onBlur={(value) => handleBlur('width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Height
                value={localValues.height}
                onChange={(value) => handleLocalChange('height', value)}
                onBlur={(value) => handleBlur('height', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginBottom: '16px' }}>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              showResetAll
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>

          <Align value={localValues.align} onChange={(value) => handleLocalChange('align', value)} onBlur={(value) => handleBlur('align', value)} />
        </Collapse.Item>

        <Collapse.Item name="2" header="Link" contentStyle={{ padding: '16px' }}>
          <Link
            href={localValues.href}
            target={localValues.target}
            onHrefChange={(value) => handleLocalChange('href', value)}
            onTargetChange={(value) => handleLocalChange('target', value)}
            onHrefBlur={(value) => handleBlur('href', value, true)}
            onTargetBlur={(value) => handleBlur('target', value, true)}
          />
        </Collapse.Item>

        <Collapse.Item name="3" header="Border" contentStyle={{ padding: '16px' }}>
          <Border
            borderWidth={localValues['border-width']}
            borderStyle={localValues['border-style']}
            borderColor={localValues['border-color']}
            onWidthChange={(value) => handleLocalChange('border-width', value)}
            onStyleChange={(value) => handleLocalChange('border-style', value)}
            onColorChange={(value) => handleLocalChange('border-color', value)}
            onWidthBlur={(value) => handleBlur('border-width', value)}
            onStyleBlur={(value) => handleBlur('border-style', value)}
            onColorBlur={(value) => handleBlur('border-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <div className={styles.attributeField}>
                <label className={styles.attributeLabel}>Title</label>
                <input
                  type="text"
                  value={localValues.title}
                  onChange={(e) => handleLocalChange('title', e.target.value)}
                  onBlur={(e) => handleBlur('title', e.target.value)}
                  className={styles.attributeInput}
                />
              </div>
            </Grid.Col>
            <Grid.Col span={12}>
              <div className={styles.attributeField}>
                <label className={styles.attributeLabel}>Alt text</label>
                <input
                  type="text"
                  value={localValues.alt}
                  onChange={(e) => handleLocalChange('alt', e.target.value)}
                  onBlur={(e) => handleBlur('alt', e.target.value)}
                  className={styles.attributeInput}
                />
              </div>
            </Grid.Col>
          </Grid.Row>

          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// Section配置面板
const SectionPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const sectionData = focusBlock.data?.value || {};
  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Setting
    'no-wrap': sectionData['no-wrap'] || false,
    'full-width': attributes['full-width'] || '',

    // Dimension
    'padding-top': attributes['padding-top'] || '10px',
    'padding-bottom': attributes['padding-bottom'] || '10px',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',

    // Background
    'background-url': attributes['background-url'] || '',
    'background-color': attributes['background-color'] || 'transparent',
    'background-repeat': attributes['background-repeat'] || 'no-repeat',
    'background-size': attributes['background-size'] || '',

    // Border
    'border-width': attributes['border-width'] || '0',
    'border-style': attributes['border-style'] || 'none',
    'border-color': attributes['border-color'] || '#000000',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      'no-wrap': sectionData['no-wrap'] || false,
      'full-width': attributes['full-width'] || '',
      'padding-top': attributes['padding-top'] || '10px',
      'padding-bottom': attributes['padding-bottom'] || '10px',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      'background-url': attributes['background-url'] || '',
      'background-color': attributes['background-color'] || 'transparent',
      'background-repeat': attributes['background-repeat'] || 'no-repeat',
      'background-size': attributes['background-size'] || '',
      'border-width': attributes['border-width'] || '0',
      'border-style': attributes['border-style'] || 'none',
      'border-color': attributes['border-color'] || '#000000',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateSectionData = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      data: {
        ...focusBlock.data,
        value: {
          ...sectionData,
          [key]: value,
        },
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string | boolean) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string | boolean, isData = false) => {
    if (isData) {
      updateSectionData(key, value);
    } else {
      updateAttributes(key, value);
    }
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['0', '1', '2', '4']}>
        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <SwitchField
                label="Group"
                checked={Boolean(localValues['no-wrap'])}
                onChange={(checked) => {
                  handleLocalChange('no-wrap', checked);
                  handleBlur('no-wrap', checked, true);
                }}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <div className={styles.attributeField}>
                <label className={styles.attributeLabel}>Full Width</label>
                <input
                  type="text"
                  value={localValues['full-width']}
                  onChange={(e) => handleLocalChange('full-width', e.target.value)}
                  onBlur={(e) => handleBlur('full-width', e.target.value)}
                  className={styles.attributeInput}
                />
              </div>
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginTop: '16px' }}>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              showResetAll
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="1" header="Background" contentStyle={{ padding: '16px' }}>
          <Background
            backgroundUrl={localValues['background-url']}
            backgroundColor={localValues['background-color']}
            backgroundRepeat={localValues['background-repeat']}
            backgroundSize={localValues['background-size']}
            onUrlChange={(value) => handleLocalChange('background-url', value)}
            onColorChange={(value) => handleLocalChange('background-color', value)}
            onRepeatChange={(value) => handleLocalChange('background-repeat', value)}
            onSizeChange={(value) => handleLocalChange('background-size', value)}
            onUrlBlur={(value) => handleBlur('background-url', value)}
            onColorBlur={(value) => handleBlur('background-color', value)}
            onRepeatBlur={(value) => handleBlur('background-repeat', value)}
            onSizeBlur={(value) => handleBlur('background-size', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="2" header="Border" contentStyle={{ padding: '16px' }}>
          <Border
            borderWidth={localValues['border-width']}
            borderStyle={localValues['border-style']}
            borderColor={localValues['border-color']}
            onWidthChange={(value) => handleLocalChange('border-width', value)}
            onStyleChange={(value) => handleLocalChange('border-style', value)}
            onColorChange={(value) => handleLocalChange('border-color', value)}
            onWidthBlur={(value) => handleBlur('border-width', value)}
            onStyleBlur={(value) => handleBlur('border-style', value)}
            onColorBlur={(value) => handleBlur('border-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// Column配置面板
const ColumnPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Dimension
    width: attributes.width || '',
    'vertical-align': attributes['vertical-align'] || 'top',
    'padding-top': attributes['padding-top'] || '0',
    'padding-bottom': attributes['padding-bottom'] || '0',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',

    // Background
    'background-color': attributes['background-color'] || 'transparent',

    // Border
    'border-width': attributes['border-width'] || '0',
    'border-style': attributes['border-style'] || 'none',
    'border-color': attributes['border-color'] || '#000000',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      width: attributes.width || '',
      'vertical-align': attributes['vertical-align'] || 'top',
      'padding-top': attributes['padding-top'] || '0',
      'padding-bottom': attributes['padding-bottom'] || '0',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      'background-color': attributes['background-color'] || 'transparent',
      'border-width': attributes['border-width'] || '0',
      'border-style': attributes['border-style'] || 'none',
      'border-color': attributes['border-color'] || '#000000',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string) => {
    updateAttributes(key, value);
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['0', '1', '2', '4']}>
        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Width
                value={localValues.width}
                onChange={(value) => handleLocalChange('width', value)}
                onBlur={(value) => handleBlur('width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <VerticalAlign
                value={localValues['vertical-align']}
                onChange={(value) => handleLocalChange('vertical-align', value)}
                onBlur={(value) => handleBlur('vertical-align', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginTop: '16px' }}>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="1" header="Background" contentStyle={{ padding: '16px' }}>
          <BackgroundColor
            label="Background color"
            value={localValues['background-color']}
            onChange={(value) => handleLocalChange('background-color', value)}
            onBlur={(value) => handleBlur('background-color', value)}
            onColorChange={(value) => handleBlur('background-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="2" header="Border" contentStyle={{ padding: '16px' }}>
          <Border
            borderWidth={localValues['border-width']}
            borderStyle={localValues['border-style']}
            borderColor={localValues['border-color']}
            onWidthChange={(value) => handleLocalChange('border-width', value)}
            onStyleChange={(value) => handleLocalChange('border-style', value)}
            onColorChange={(value) => handleLocalChange('border-color', value)}
            onWidthBlur={(value) => handleBlur('border-width', value)}
            onStyleBlur={(value) => handleBlur('border-style', value)}
            onColorBlur={(value) => handleBlur('border-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// Social配置面板
const SocialPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Setting
    mode: attributes.mode || 'horizontal',
    align: attributes.align || 'center',

    // Typography
    'font-family': attributes['font-family'] || '-apple-system',
    'font-size': attributes['font-size'] || '14px',
    'font-weight': attributes['font-weight'] || '400',
    'line-height': attributes['line-height'] || '1',
    color: attributes.color || '#000000',
    'container-background-color': attributes['container-background-color'] || 'transparent',
    'text-decoration': attributes['text-decoration'] || 'none',
    'font-style': attributes['font-style'] || 'normal',

    // Dimension
    'icon-size': attributes['icon-size'] || '20px',
    'border-radius': attributes['border-radius'] || '0',
    'padding-top': attributes['padding-top'] || '10px',
    'padding-bottom': attributes['padding-bottom'] || '10px',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',
    'inner-padding-top': attributes['inner-padding-top'] || '4px',
    'inner-padding-bottom': attributes['inner-padding-bottom'] || '4px',
    'inner-padding-left': attributes['inner-padding-left'] || '4px',
    'inner-padding-right': attributes['inner-padding-right'] || '4px',
    'text-padding-top': attributes['text-padding-top'] || '4px',
    'text-padding-bottom': attributes['text-padding-bottom'] || '4px',
    'text-padding-left': attributes['text-padding-left'] || '4px',
    'text-padding-right': attributes['text-padding-right'] || '4px',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      mode: attributes.mode || 'horizontal',
      align: attributes.align || 'center',
      'font-family': attributes['font-family'] || '-apple-system',
      'font-size': attributes['font-size'] || '14px',
      'font-weight': attributes['font-weight'] || '400',
      'line-height': attributes['line-height'] || '1',
      color: attributes.color || '#000000',
      'container-background-color': attributes['container-background-color'] || 'transparent',
      'text-decoration': attributes['text-decoration'] || 'none',
      'font-style': attributes['font-style'] || 'normal',
      'icon-size': attributes['icon-size'] || '20px',
      'border-radius': attributes['border-radius'] || '0',
      'padding-top': attributes['padding-top'] || '10px',
      'padding-bottom': attributes['padding-bottom'] || '10px',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      'inner-padding-top': attributes['inner-padding-top'] || '4px',
      'inner-padding-bottom': attributes['inner-padding-bottom'] || '4px',
      'inner-padding-left': attributes['inner-padding-left'] || '4px',
      'inner-padding-right': attributes['inner-padding-right'] || '4px',
      'text-padding-top': attributes['text-padding-top'] || '4px',
      'text-padding-bottom': attributes['text-padding-bottom'] || '4px',
      'text-padding-left': attributes['text-padding-left'] || '4px',
      'text-padding-right': attributes['text-padding-right'] || '4px',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string) => {
    updateAttributes(key, value);
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['1', '3', '0', '4']}>
        <Collapse.Item name="1" header="Setting" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Mode value={localValues.mode} onChange={(value) => handleLocalChange('mode', value)} onBlur={(value) => handleBlur('mode', value)} />
            </Grid.Col>
            <Grid.Col span={12}>
              <Align
                value={localValues.align}
                onChange={(value) => handleLocalChange('align', value)}
                onBlur={(value) => handleBlur('align', value)}
              />
            </Grid.Col>
          </Grid.Row>
        </Collapse.Item>

        <Collapse.Item name="3" header="Typography" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontFamily
                value={localValues['font-family']}
                onChange={(value) => handleLocalChange('font-family', value)}
                onBlur={(value) => handleBlur('font-family', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontSize
                value={localValues['font-size']}
                onChange={(value) => handleLocalChange('font-size', value)}
                onBlur={(value) => handleBlur('font-size', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <FontWeight
                value={localValues['font-weight']}
                onChange={(value) => handleLocalChange('font-weight', value)}
                onBlur={(value) => handleBlur('font-weight', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <LineHeight
                value={localValues['line-height']}
                onChange={(value) => handleLocalChange('line-height', value)}
                onBlur={(value) => handleBlur('line-height', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Color
                value={localValues.color}
                onChange={(value) => handleLocalChange('color', value)}
                onBlur={(value) => handleBlur('color', value)}
                onColorChange={(value) => handleBlur('color', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <ContainerBackgroundColor
                title="Background color"
                value={localValues['container-background-color']}
                onChange={(value) => handleLocalChange('container-background-color', value)}
                onBlur={(value) => handleBlur('container-background-color', value)}
                onColorChange={(value) => handleBlur('container-background-color', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <TextDecoration
                value={localValues['text-decoration']}
                onChange={(value) => handleLocalChange('text-decoration', value)}
                onBlur={(value) => handleBlur('text-decoration', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <FontStyle
                value={localValues['font-style']}
                onChange={(value) => handleLocalChange('font-style', value)}
                onBlur={(value) => handleBlur('font-style', value)}
              />
            </Grid.Col>
          </Grid.Row>
        </Collapse.Item>

        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <IconSize
                value={localValues['icon-size']}
                onChange={(value) => handleLocalChange('icon-size', value)}
                onBlur={(value) => handleBlur('icon-size', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <BorderRadius
                value={localValues['border-radius']}
                onChange={(value) => handleLocalChange('border-radius', value)}
                onBlur={(value) => handleBlur('border-radius', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div className={styles.panelSection}>
            <div className={styles.sectionTitle}>Padding</div>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              showResetAll
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>

          <div className={styles.panelSection}>
            <div className={styles.sectionTitle}>Icon Padding</div>
            <Padding
              top={localValues['inner-padding-top']}
              bottom={localValues['inner-padding-bottom']}
              left={localValues['inner-padding-left']}
              right={localValues['inner-padding-right']}
              onTopChange={(value) => handleLocalChange('inner-padding-top', value)}
              onBottomChange={(value) => handleLocalChange('inner-padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('inner-padding-left', value)}
              onRightChange={(value) => handleLocalChange('inner-padding-right', value)}
              onTopBlur={(value) => handleBlur('inner-padding-top', value)}
              onBottomBlur={(value) => handleBlur('inner-padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('inner-padding-left', value)}
              onRightBlur={(value) => handleBlur('inner-padding-right', value)}
            />
          </div>

          <div className={styles.panelSection}>
            <div className={styles.sectionTitle}>Text Padding</div>
            <Padding
              top={localValues['text-padding-top']}
              bottom={localValues['text-padding-bottom']}
              left={localValues['text-padding-left']}
              right={localValues['text-padding-right']}
              onTopChange={(value) => handleLocalChange('text-padding-top', value)}
              onBottomChange={(value) => handleLocalChange('text-padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('text-padding-left', value)}
              onRightChange={(value) => handleLocalChange('text-padding-right', value)}
              onTopBlur={(value) => handleBlur('text-padding-top', value)}
              onBottomBlur={(value) => handleBlur('text-padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('text-padding-left', value)}
              onRightBlur={(value) => handleBlur('text-padding-right', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// Hero配置面板
const HeroPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Dimension
    mode: attributes.mode || 'fluid-height',
    width: attributes.width || '',
    height: attributes.height || '',
    'padding-top': attributes['padding-top'] || '0',
    'padding-bottom': attributes['padding-bottom'] || '0',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',
    'vertical-align': attributes['vertical-align'] || 'top',

    // Background
    'background-url': attributes['background-url'] || '',
    'background-width': attributes['background-width'] || 'auto',
    'background-height': attributes['background-height'] || 'auto',
    'background-position': attributes['background-position'] || 'center center',
    'border-radius': attributes['border-radius'] || '0',
    'background-color': attributes['background-color'] || 'transparent',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      mode: attributes.mode || 'fluid-height',
      width: attributes.width || '',
      height: attributes.height || '',
      'padding-top': attributes['padding-top'] || '0',
      'padding-bottom': attributes['padding-bottom'] || '0',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      'vertical-align': attributes['vertical-align'] || 'top',
      'background-url': attributes['background-url'] || '',
      'background-width': attributes['background-width'] || 'auto',
      'background-height': attributes['background-height'] || 'auto',
      'background-position': attributes['background-position'] || 'center center',
      'border-radius': attributes['border-radius'] || '0',
      'background-color': attributes['background-color'] || 'transparent',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string) => {
    updateAttributes(key, value);
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['0', '1', '4']}>
        <Collapse.Item name="0" header="Dimension" contentStyle={{ padding: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <HeroMode value={localValues.mode} onChange={(value) => handleLocalChange('mode', value)} onBlur={(value) => handleBlur('mode', value)} />
          </div>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Width
                value={localValues.width}
                onChange={(value) => handleLocalChange('width', value)}
                onBlur={(value) => handleBlur('width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <Height
                value={localValues.height}
                onChange={(value) => handleLocalChange('height', value)}
                onBlur={(value) => handleBlur('height', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginTop: '16px' }}>
            <Padding
              top={localValues['padding-top']}
              bottom={localValues['padding-bottom']}
              left={localValues['padding-left']}
              right={localValues['padding-right']}
              showResetAll
              onTopChange={(value) => handleLocalChange('padding-top', value)}
              onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
              onLeftChange={(value) => handleLocalChange('padding-left', value)}
              onRightChange={(value) => handleLocalChange('padding-right', value)}
              onTopBlur={(value) => handleBlur('padding-top', value)}
              onBottomBlur={(value) => handleBlur('padding-bottom', value)}
              onLeftBlur={(value) => handleBlur('padding-left', value)}
              onRightBlur={(value) => handleBlur('padding-right', value)}
            />
          </div>

          <div style={{ marginTop: '16px' }}>
            <VerticalAlign
              value={localValues['vertical-align']}
              onChange={(value) => handleLocalChange('vertical-align', value)}
              onBlur={(value) => handleBlur('vertical-align', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="1" header="Background" contentStyle={{ padding: '16px' }}>
          <div style={{ marginBottom: '16px' }}>
            <ImageUploader
              label="Background image"
              value={localValues['background-url']}
              onChange={(value) => handleLocalChange('background-url', value)}
              onBlur={(value) => handleBlur('background-url', value)}
              helpText="The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally."
            />
          </div>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <BackgroundSize
                type="width"
                value={localValues['background-width']}
                onChange={(value) => handleLocalChange('background-width', value)}
                onBlur={(value) => handleBlur('background-width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <BackgroundSize
                type="height"
                value={localValues['background-height']}
                onChange={(value) => handleLocalChange('background-height', value)}
                onBlur={(value) => handleBlur('background-height', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <BackgroundPosition
                value={localValues['background-position']}
                onChange={(value) => handleLocalChange('background-position', value)}
                onBlur={(value) => handleBlur('background-position', value)}
              />
            </Grid.Col>
            <Grid.Col span={12}>
              <BorderRadius
                value={localValues['border-radius']}
                onChange={(value) => handleLocalChange('border-radius', value)}
                onBlur={(value) => handleBlur('border-radius', value)}
              />
            </Grid.Col>
          </Grid.Row>

          <div style={{ marginTop: '16px' }}>
            <BackgroundColor
              label="Background color"
              value={localValues['background-color']}
              onChange={(value) => handleLocalChange('background-color', value)}
              onBlur={(value) => handleBlur('background-color', value)}
              onColorChange={(value) => handleBlur('background-color', value)}
            />
          </div>
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// 分割线配置面板
const DividerPanel: FC = () => {
  const { focusBlock, setValueByIdx } = useBlock();
  const { focusIdx } = useFocusIdx();

  if (!focusBlock || !focusIdx) return null;

  const attributes = focusBlock.attributes || {};

  // 本地状态管理
  const [localValues, setLocalValues] = useState({
    // Dimension
    width: attributes.width || '100%',
    align: attributes.align || 'center',
    'padding-top': attributes['padding-top'] || '10px',
    'padding-bottom': attributes['padding-bottom'] || '10px',
    'padding-left': attributes['padding-left'] || '0',
    'padding-right': attributes['padding-right'] || '0',

    // Border
    'border-width': attributes['border-width'] || '1px',
    'border-style': attributes['border-style'] || 'solid',
    'border-color': attributes['border-color'] || '#000000',

    // Background
    'container-background-color': attributes['container-background-color'] || 'transparent',

    // Extra
    'css-class': attributes['css-class'] || '',
  });

  // 当 focusBlock 变化时同步本地状态
  useEffect(() => {
    setLocalValues({
      width: attributes.width || '100%',
      align: attributes.align || 'center',
      'padding-top': attributes['padding-top'] || '10px',
      'padding-bottom': attributes['padding-bottom'] || '10px',
      'padding-left': attributes['padding-left'] || '0',
      'padding-right': attributes['padding-right'] || '0',
      'border-width': attributes['border-width'] || '1px',
      'border-style': attributes['border-style'] || 'solid',
      'border-color': attributes['border-color'] || '#000000',
      'container-background-color': attributes['container-background-color'] || 'transparent',
      'css-class': attributes['css-class'] || '',
    });
  }, [focusBlock]);

  const updateAttributes = (key: string, value: any) => {
    const updatedBlock = {
      ...focusBlock,
      attributes: {
        ...attributes,
        [key]: value,
      },
    };
    setValueByIdx(focusIdx, updatedBlock);
  };

  // 处理本地值变化
  const handleLocalChange = (key: string, value: string) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }));
  };

  // 处理失焦事件
  const handleBlur = (key: string, value: string) => {
    updateAttributes(key, value);
  };

  return (
    <div style={{ padding: '0' }}>
      <Collapse defaultActiveKey={['1', '2', '3', '4']}>
        <Collapse.Item name="1" header="Dimension" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <Width
                value={localValues.width}
                onChange={(value) => handleLocalChange('width', value)}
                onBlur={(value) => handleBlur('width', value)}
              />
            </Grid.Col>
            <Grid.Col span={12} />
          </Grid.Row>

          <div style={{ marginBottom: '16px' }}>
            <Align value={localValues.align} onChange={(value) => handleLocalChange('align', value)} onBlur={(value) => handleBlur('align', value)} />
          </div>

          <Padding
            top={localValues['padding-top']}
            bottom={localValues['padding-bottom']}
            left={localValues['padding-left']}
            right={localValues['padding-right']}
            onTopChange={(value) => handleLocalChange('padding-top', value)}
            onBottomChange={(value) => handleLocalChange('padding-bottom', value)}
            onLeftChange={(value) => handleLocalChange('padding-left', value)}
            onRightChange={(value) => handleLocalChange('padding-right', value)}
            onTopBlur={(value) => handleBlur('padding-top', value)}
            onBottomBlur={(value) => handleBlur('padding-bottom', value)}
            onLeftBlur={(value) => handleBlur('padding-left', value)}
            onRightBlur={(value) => handleBlur('padding-right', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="2" header="Border" contentStyle={{ padding: '16px' }}>
          <Border
            borderWidth={localValues['border-width']}
            borderStyle={localValues['border-style']}
            borderColor={localValues['border-color']}
            onWidthChange={(value) => handleLocalChange('border-width', value)}
            onStyleChange={(value) => handleLocalChange('border-style', value)}
            onColorChange={(value) => handleLocalChange('border-color', value)}
            onWidthBlur={(value) => handleBlur('border-width', value)}
            onStyleBlur={(value) => handleBlur('border-style', value)}
            onColorBlur={(value) => handleBlur('border-color', value)}
          />
        </Collapse.Item>

        <Collapse.Item name="3" header="Background" contentStyle={{ padding: '16px' }}>
          <Grid.Row {...attributesGridRowProps}>
            <Grid.Col span={12}>
              <ContainerBackgroundColor
                title="Background"
                value={localValues['container-background-color']}
                onChange={(value) => handleLocalChange('container-background-color', value)}
                onBlur={(value) => handleBlur('container-background-color', value)}
                onColorChange={(value) => handleBlur('container-background-color', value)}
              />
            </Grid.Col>
            <Grid.Col span={12} />
          </Grid.Row>
        </Collapse.Item>

        <Collapse.Item name="4" header="Extra" contentStyle={{ padding: '16px' }}>
          <ClassName
            value={localValues['css-class']}
            onChange={(value) => handleLocalChange('css-class', value)}
            onBlur={(value) => handleBlur('css-class', value)}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
};

// 默认配置面板
const DefaultPanel: FC<{ blockType: string }> = ({ blockType }) => {
  return (
    <div style={{ padding: '16px' }}>
      <h3>{blockType} 设置</h3>
      <p>这里是 {blockType} 类型的配置选项</p>
    </div>
  );
};

export const AttributePanel: FC = () => {
  const { focusIdx } = useFocusIdx();
  const { focusBlock } = useBlock();

  // 如果没有选中的块，不显示任何内容
  if (!focusIdx || !focusBlock) {
    return null;
  }

  const blockType = focusBlock.type;

  // 根据块类型渲染不同的配置面板
  const renderPanel = () => {
    switch (blockType) {
      case BasicType.PAGE:
        return <PagePanel />;
      case BasicType.TEXT:
      case AdvancedType.TEXT:
        return <TextPanel />;
      case BasicType.BUTTON:
      case AdvancedType.BUTTON:
        return <ButtonPanel />;
      case BasicType.IMAGE:
      case AdvancedType.IMAGE:
        return <ImagePanel />;
      case BasicType.DIVIDER:
      case AdvancedType.DIVIDER:
        return <DividerPanel />;
      case BasicType.SPACER:
      case AdvancedType.SPACER:
        return <DividerPanel />; // 使用DividerPanel，spacer和divider配置类似
      case BasicType.SECTION:
      case AdvancedType.SECTION:
        return <SectionPanel />;
      case BasicType.COLUMN:
      case AdvancedType.COLUMN:
        return <ColumnPanel />;
      case BasicType.SOCIAL:
      case AdvancedType.SOCIAL:
        return <SocialPanel />;
      case BasicType.HERO:
      case AdvancedType.HERO:
        return <HeroPanel />;
      case AdvancedType.NAVBAR:
      case AdvancedType.ACCORDION:
      case AdvancedType.CAROUSEL:
      case AdvancedType.TABLE:
      case AdvancedType.WRAPPER:
      case AdvancedType.GROUP:
        return <DefaultPanel blockType={blockType} />;
      default:
        return <DefaultPanel blockType={blockType} />;
    }
  };

  return (
    <div className={styles.attributePanelContainer}>
      <div className={styles.attributePanelHeader}>当前选中: {blockType}</div>
      {renderPanel()}
    </div>
  );
};
