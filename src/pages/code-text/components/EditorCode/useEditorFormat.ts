import { useRef, useCallback, useEffect } from 'react';
import { EDITOR_CODE_TYPE } from './enum';
import { EDITOR_VALIDATION_CONFIGS } from './config';

export interface UseEditorFormatOptions {
  type: EDITOR_CODE_TYPE;
  readonly?: boolean;
  onChange?: (value: string) => void;
  onValidationError?: (error: string) => void; // 新增：校验错误回调
  customConfig?: Partial<FormatConfig>;
}

export interface UseEditorFormatReturn {
  formatDocument: () => void;
  handleInitialFormat: () => void;
  handleBlurFormat: () => void;
  setupEditor: (editor: any, monaco: any) => void;
  lastValidationError: string | null; // 新增：最后一次校验错误
  resetInitialFormat: () => void;
}

// 格式化配置接口
export interface FormatConfig {
  // 格式化延迟时间（毫秒）
  debounceDelay: number;
  // 最小间隔时间（毫秒）
  minInterval: number;
  // 初始化延迟时间（毫秒）
  initDelay: number;
  // 格式化后的回调延迟时间（毫秒）
  callbackDelay: number;
  // 是否启用防抖
  enableDebounce: boolean;
  // 是否在初始化时格式化
  formatOnInit: boolean;
  // 是否在失焦时格式化
  formatOnBlur: boolean;
  // 是否在格式化前校验代码
  validateBeforeFormat: boolean;
  // 校验失败时是否显示错误信息
  showValidationError: boolean;
}

// 不同语言的格式化配置
export const FORMAT_CONFIGS: Record<EDITOR_CODE_TYPE, FormatConfig> = {
  [EDITOR_CODE_TYPE.JSON]: {
    debounceDelay: 500,
    minInterval: 1000,
    initDelay: 200,
    callbackDelay: 100,
    enableDebounce: true,
    formatOnInit: true,
    formatOnBlur: true,
    validateBeforeFormat: true, // JSON 格式化前校验
    showValidationError: true,
  },
  [EDITOR_CODE_TYPE.JAVASCRIPT]: {
    debounceDelay: 800, // JS 格式化可能更复杂，延迟更长
    minInterval: 1500,
    initDelay: 300,
    callbackDelay: 150,
    enableDebounce: true,
    formatOnInit: true,
    formatOnBlur: true,
    validateBeforeFormat: true, // JS 格式化前校验
    showValidationError: true,
  },
  [EDITOR_CODE_TYPE.CSS]: {
    debounceDelay: 400,
    minInterval: 800,
    initDelay: 200,
    callbackDelay: 100,
    enableDebounce: true,
    formatOnInit: true,
    formatOnBlur: true,
    validateBeforeFormat: false, // CSS 可以不校验，因为格式化比较安全
    showValidationError: false,
  },
};

// 默认格式化配置
export const DEFAULT_FORMAT_CONFIG: FormatConfig = {
  debounceDelay: 500,
  minInterval: 1000,
  initDelay: 200,
  callbackDelay: 100,
  enableDebounce: true,
  formatOnInit: true,
  formatOnBlur: true,
  validateBeforeFormat: true,
  showValidationError: true,
};

export const useEditorFormat = (options: UseEditorFormatOptions): UseEditorFormatReturn => {
  const { type, readonly = false, onChange, onValidationError, customConfig = {} } = options;

  // 获取格式化配置
  const config: FormatConfig = {
    ...DEFAULT_FORMAT_CONFIG,
    ...FORMAT_CONFIGS[type],
    ...customConfig,
  };

  // 获取编辑器校验配置
  const validationConfig = EDITOR_VALIDATION_CONFIGS[type];

  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);
  const formatTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastFormatTime = useRef<number>(0);
  const isInitialFormatDone = useRef<boolean>(false);
  const lastValidationErrorRef = useRef<string | null>(null);

  // 清理定时器
  const clearFormatTimeout = useCallback(() => {
    if (formatTimeoutRef.current) {
      clearTimeout(formatTimeoutRef.current);
      formatTimeoutRef.current = null;
    }
  }, []);

  // 校验代码
  const validateCode = useCallback(
    (code: string): { valid: boolean; error?: string } => {
      if (!config.validateBeforeFormat || !validationConfig?.validator) {
        return { valid: true };
      }

      try {
        const result = validationConfig.validator(code);

        if (result.valid) {
          lastValidationErrorRef.current = null;
          return { valid: true };
        } else {
          const error = result.error || '代码校验失败';
          lastValidationErrorRef.current = error;

          if (config.showValidationError) {
            onValidationError?.(error);
            console.warn(`格式化前校验失败 [${type}]:`, error);
          }

          return { valid: false, error };
        }
      } catch (error: any) {
        const errorMsg = `校验过程出错: ${error?.message || '未知错误'}`;
        lastValidationErrorRef.current = errorMsg;

        if (config.showValidationError) {
          onValidationError?.(errorMsg);

          console.error(`校验过程异常 [${type}]:`, error);
        }

        return { valid: false, error: errorMsg };
      }
    },
    [config.validateBeforeFormat, config.showValidationError, validationConfig, type, onValidationError],
  );

  // 检查是否可以格式化
  const canFormat = useCallback((): { canFormat: boolean; reason?: string } => {
    if (!editorRef.current) {
      return { canFormat: false, reason: '编辑器未初始化' };
    }

    const currentValue = editorRef.current.getValue();
    if (!currentValue || !currentValue.trim()) {
      return { canFormat: false, reason: '内容为空' };
    }

    // 校验代码
    const validationResult = validateCode(currentValue);
    if (!validationResult.valid) {
      return {
        canFormat: false,
        reason: `代码校验失败: ${validationResult.error}`,
      };
    }

    return { canFormat: true };
  }, [readonly, validateCode]);

  // 实际执行格式化的函数
  const executeFormat = useCallback(async (): Promise<boolean> => {
    const formatCheck = canFormat();
    if (!formatCheck.canFormat) {
      // eslint-disable-next-line no-console
      console.log('跳过格式化:', formatCheck.reason);
      return false;
    }

    try {
      // 尝试格式化
      const action = editorRef.current.getAction('editor.action.formatDocument');
      if (action) {
        await action.run();
      } else {
        editorRef.current.trigger(null, 'editor.action.formatDocument', null);
      }

      // 更新上次格式化时间
      lastFormatTime.current = Date.now();

      // 格式化后获取值并触发onChange
      setTimeout(() => {
        if (editorRef.current && onChange) {
          const formattedValue = editorRef.current.getValue();
          onChange(formattedValue);
        }
      }, config.callbackDelay);
      // eslint-disable-next-line no-console
      console.log(`格式化成功 [${type}]`);
      return true;
    } catch (error) {
      console.warn('格式化执行失败:', error);
      return false;
    }
  }, [canFormat, onChange, config.callbackDelay, type]);

  // 带防抖的格式化函数
  const formatDocument = useCallback(() => {
    const formatCheck = canFormat();
    if (!formatCheck.canFormat) {
      return;
    }

    if (!config.enableDebounce) {
      executeFormat();
      return;
    }

    // 防抖逻辑
    const now = Date.now();
    const timeSinceLastFormat = now - lastFormatTime.current;

    if (timeSinceLastFormat < config.minInterval) {
      clearFormatTimeout();
      formatTimeoutRef.current = setTimeout(() => {
        executeFormat();
      }, config.debounceDelay);
      return;
    }

    executeFormat();
  }, [canFormat, config.enableDebounce, config.minInterval, config.debounceDelay, clearFormatTimeout, executeFormat]);

  // 初始格式化
  const handleInitialFormat = useCallback(() => {
    if (!config.formatOnInit || isInitialFormatDone.current) {
      isInitialFormatDone.current = true;
      return;
    }

    setTimeout(() => {
      executeFormat().then(() => {
        isInitialFormatDone.current = true;
      });
    }, config.initDelay);
  }, [config.formatOnInit, config.initDelay, executeFormat]);

  // 失焦格式化
  const handleBlurFormat = useCallback(() => {
    if (!config.formatOnBlur) return;
    formatDocument();
  }, [config.formatOnBlur, formatDocument]);

  // 设置编辑器实例
  const setupEditor = useCallback((editor: any, monaco: any) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // 重置状态
    isInitialFormatDone.current = false;
    lastValidationErrorRef.current = null;
  }, []);

  // 重置初始格式化状态
  const resetInitialFormat = useCallback(() => {
    isInitialFormatDone.current = false;
    lastValidationErrorRef.current = null;

    if (editorRef.current && config.formatOnInit) {
      setTimeout(handleInitialFormat, config.initDelay);
    }
  }, [handleInitialFormat, config.formatOnInit, config.initDelay]);

  // 清理资源
  useEffect(() => {
    return () => {
      clearFormatTimeout();
    };
  }, [clearFormatTimeout]);

  return {
    formatDocument,
    handleInitialFormat,
    handleBlurFormat,
    setupEditor,
    lastValidationError: lastValidationErrorRef.current,
    resetInitialFormat,
  } as UseEditorFormatReturn & { resetInitialFormat: () => void };
};
