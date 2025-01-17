/** 富文本编辑器错误类型 */
export class RichTextError extends Error {
  constructor(
    message: string,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = 'RichTextError';
  }
}

/**
 * 错误处理包装器
 * @param fn 需要包装的函数
 * @param errorMessage 错误信息
 * @returns 包装后的函数
 */
export function withErrorHandling<T extends (...args: any[]) => any>(fn: T, errorMessage: string): (...args: Parameters<T>) => ReturnType<T> {
  return (...args: Parameters<T>): ReturnType<T> => {
    try {
      return fn(...args);
    } catch (error) {
      throw new RichTextError(`${errorMessage}: ${error instanceof Error ? error.message : String(error)}`, error);
    }
  };
}
