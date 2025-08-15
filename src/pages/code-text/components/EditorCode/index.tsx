import { Editor as VsEditor } from '@monaco-editor/react';
import { FC, useMemo, useCallback, useEffect, useState } from 'react';
import styles from './index.less';
import { EDITOR_CODE_TYPE } from './enum';
import { EDITOR_VALIDATION_CONFIGS } from './config';
import { useEditorFormat } from './useEditorFormat';
import classnames from 'classnames';

export interface EditorCodeProps {
  type: EDITOR_CODE_TYPE;
  onChange?: (value: string) => void;
  value?: string;
  readonly?: boolean;
  className?: string;
}

export const EditorCode: FC<EditorCodeProps> = ({ type, onChange, value, readonly, className }) => {
  const config: any = EDITOR_VALIDATION_CONFIGS[type];
  const [validationError, setValidationError] = useState<string | null>(null);

  // 使用格式化 hooks
  const { handleInitialFormat, handleBlurFormat, setupEditor, resetInitialFormat } = useEditorFormat({
    type,
    readonly,
    onChange,
    onValidationError: (error) => {
      setValidationError(error);
      // 3秒后自动清除错误提示
      setTimeout(() => {
        setValidationError(null);
      }, 3000);
    },
    // 可以传入自定义配置
    // customConfig: {
    //   validateBeforeFormat: false, // 禁用校验
    //   showValidationError: false   // 不显示错误
    // }
  });

  const readonlyOptions = useMemo(() => {
    if (!readonly) return {};
    return {
      readOnly: readonly,
      domReadOnly: readonly,
      contextmenu: !readonly,
      overviewRulerBorder: !readonly,
      hideCursorInOverviewRuler: readonly,
      minimap: { enabled: false },
    };
  }, [readonly]);

  // 处理值变化
  const handleValueChange = useCallback(
    (str: string = '') => {
      onChange?.(str);
      // 输入时清除校验错误
      if (validationError) {
        setValidationError(null);
      }
    },
    [onChange, validationError],
  );

  // 编辑器挂载回调
  const handleEditorDidMount = useCallback(
    (editor: any, monaco: any) => {
      setupEditor(editor, monaco);

      // 设置语言配置
      monaco.languages.getLanguages().forEach((language: any) => {
        if (language.id) {
          try {
            monaco.languages.setLanguageConfiguration(language.id, {
              indentationRules: {
                decreaseIndentPattern: /^(.*\*\/)?\s*\}.*$/,
                increaseIndentPattern: /^.*\{[^}"']*$/,
              },
            });
          } catch {
            // 忽略可能的错误
          }
        }
      });

      // 监听失焦事件
      editor.onDidBlurEditorText(handleBlurFormat);

      // 执行初始格式化
      handleInitialFormat();
    },
    [setupEditor, handleBlurFormat, handleInitialFormat],
  );

  // 当value属性变化时，重置格式化状态
  useEffect(() => {
    if (value !== undefined) {
      resetInitialFormat();
      setValidationError(null);
    }
  }, [value, resetInitialFormat]);

  return (
    <div className={classnames(styles.editorWrapper, className)}>
      <VsEditor
        className={classnames({ [styles.readonlyModal as string]: readonly }, { [styles.hasError as string]: validationError })}
        height="20vh"
        language={config?.language}
        defaultLanguage={config?.language || 'javascript'}
        defaultValue={config?.defaultValue || '//请输入'}
        value={value}
        onMount={handleEditorDidMount}
        onChange={!readonly ? undefined : handleValueChange}
        options={{
          ...config?.options,
          insertSpaces: true,
          tabSize: 2,
          detectIndentation: false,
          formatOnType: false,
          formatOnPaste: true,
          minimap: {
            enabled: true,
            side: 'right',
            size: 'proportional',
            showSlider: 'mouseover',
            renderCharacters: true,
            maxColumn: 120,
            scale: 1,
          },
          ...readonlyOptions,
        }}
      />
    </div>
  );
};
