import { useRef, useState, useCallback } from 'react';
import { UseEmailEditorReturn, EmailEditorRef, EmailEditorDesign, SendGridTemplate } from '../types';
import { validateSendGridTemplate, convertSendGridToDesign, convertHtmlToDesign, BLANK_DESIGN } from '../configs';

/**
 * 邮件编辑器自定义Hook
 * 提供编辑器状态管理、模板导入导出等功能
 */
export const useEmailEditor = (): UseEmailEditorReturn => {
  // 编辑器实例引用
  const editorRef = useRef<EmailEditorRef>(null);

  // 状态管理
  const [design, setDesign] = useState<EmailEditorDesign | null>(null);
  const [html, setHtml] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 清除错误状态
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * 设置错误状态
   */
  const setErrorState = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setLoading(false);
  }, []);

  /**
   * 导入模板
   * 支持SendGrid模板、编辑器设计格式和HTML字符串
   */
  const importTemplate = useCallback(
    async (template: SendGridTemplate | EmailEditorDesign | string) => {
      try {
        setLoading(true);
        clearError();

        if (!editorRef.current?.editor) {
          throw new Error('编辑器未初始化');
        }

        let designToLoad: EmailEditorDesign;

        // 判断输入类型并进行相应转换
        if (typeof template === 'string') {
          // HTML字符串转换
          designToLoad = convertHtmlToDesign(template);
        } else if (validateSendGridTemplate(template)) {
          // SendGrid模板转换
          designToLoad = convertSendGridToDesign(template as SendGridTemplate);
        } else {
          // 直接使用编辑器设计格式
          designToLoad = template as EmailEditorDesign;
        }

        // 加载设计到编辑器
        editorRef.current.editor.loadDesign(designToLoad);
        setDesign(designToLoad);

        // 导出HTML以更新状态
        editorRef.current.editor.exportHtml((data) => {
          setHtml(data.html);
        });

        setLoading(false);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '导入模板失败';
        setErrorState(errorMessage);
      }
    },
    [clearError, setErrorState],
  );

  /**
   * 导出模板设计
   */
  const exportTemplate = useCallback(async (): Promise<EmailEditorDesign | null> => {
    try {
      setLoading(true);
      clearError();

      if (!editorRef.current?.editor) {
        throw new Error('编辑器未初始化');
      }

      return new Promise((resolve, reject) => {
        editorRef.current!.editor.saveDesign((design) => {
          try {
            setDesign(design);
            setLoading(false);
            resolve(design);
          } catch (err) {
            const errorMessage = err instanceof Error ? err.message : '导出模板失败';
            setErrorState(errorMessage);
            reject(new Error(errorMessage));
          }
        });
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '导出模板失败';
      setErrorState(errorMessage);
      return null;
    }
  }, [clearError, setErrorState]);

  /**
   * 导出HTML
   */
  const exportHtml = useCallback(async (): Promise<string> => {
    try {
      setLoading(true);
      clearError();

      if (!editorRef.current?.editor) {
        throw new Error('编辑器未初始化');
      }

      return new Promise((resolve, reject) => {
        editorRef.current!.editor.exportHtml((data) => {
          try {
            setDesign(data.design);
            setHtml(data.html);
            setLoading(false);
            resolve(data.html);
          } catch (err) {
            const errorMessage = err instanceof Error ? err.message : '导出HTML失败';
            setErrorState(errorMessage);
            reject(new Error(errorMessage));
          }
        });
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '导出HTML失败';
      setErrorState(errorMessage);
      return '';
    }
  }, [clearError, setErrorState]);

  /**
   * 重置编辑器
   */
  const resetEditor = useCallback(() => {
    try {
      clearError();

      if (editorRef.current?.editor) {
        editorRef.current.editor.loadDesign(BLANK_DESIGN);
        setDesign(BLANK_DESIGN);
        setHtml('');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '重置编辑器失败';
      setErrorState(errorMessage);
    }
  }, [clearError, setErrorState]);

  return {
    editorRef,
    design,
    html,
    importTemplate,
    exportTemplate,
    exportHtml,
    resetEditor,
    loading,
    error,
    clearError,
  };
};
