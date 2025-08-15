import { EDITOR_CODE_TYPE } from './enum';

// 通用Monaco编辑器配置
const commonMonacoOptions = {
  fontSize: 14,
  minimap: { enabled: false },
  automaticLayout: true,
  wordWrap: 'on',
  scrollBeyondLastLine: false,
  formatOnPaste: true,
  formatOnType: true,
  insertSpaces: true, // 使用空格而不是Tab
  tabSize: 2, // 使用2空格缩进
  detectIndentation: false, // 禁用自动检测缩进
};

// 编辑器校验配置
export const EDITOR_VALIDATION_CONFIGS: { [key: string]: any } = {
  [EDITOR_CODE_TYPE.JSON]: {
    language: 'json',
    // displayName: 'JSON',
    // 		defaultValue: `{
    //   "title": "配置文件示例",
    //   "version": "1.0.0",
    //   "author": {
    //     "name": "开发者",
    //     "email": "developer@example.com"
    //   },
    //   "settings": {
    //     "debug": true,
    //     "timeout": 5000,
    //     "retryAttempts": 3
    //   },
    //   "features": [
    //     "authentication",
    //     "logging",
    //     "caching"
    //   ]
    // }`,

    validator: (code: string) => {
      if (!code.trim()) {
        return { valid: false, error: 'JSON 内容不能为空' };
      }

      try {
        const parsed = JSON.parse(code);

        // 检查是否为有效的对象或数组
        if (typeof parsed !== 'object') {
          return {
            valid: false,
            error: 'JSON 必须是对象或数组类型',
          };
        }

        return {
          valid: true,
          data: parsed,
          message: 'JSON 格式正确',
        };
      } catch (error: any) {
        // 解析具体的错误位置
        const match = error?.message?.match(/position (\d+)/);
        const position = match ? `位置 ${match[1]}` : '';

        return {
          valid: false,
          error: `JSON 语法错误: ${error?.message || ''} ${position}`.trim(),
        };
      }
    },

    // Monaco Editor 配置
    options: {
      ...commonMonacoOptions,
      // JSON 特定配置
      quickSuggestions: {
        other: true,
        comments: false,
        strings: true,
      },
    },
  },

  [EDITOR_CODE_TYPE.JAVASCRIPT]: {
    language: 'javascript',
    displayName: 'JavaScript',

    // JavaScript 校验器
    validator: (code: string) => {
      if (!code.trim()) {
        return { valid: false, error: 'JavaScript 代码不能为空' };
      }

      try {
        // 使用 Function 构造器检查语法
        new Function(code);

        // 检查一些潜在的问题
        const warnings = [];

        // 检查是否使用了 eval
        if (code.includes('eval(')) {
          warnings.push('使用 eval() 可能存在安全风险');
        }

        // 检查是否有未闭合的大括号
        const openBraces = (code.match(/{/g) || []).length;
        const closeBraces = (code.match(/}/g) || []).length;
        if (openBraces !== closeBraces) {
          return {
            valid: false,
            error: `大括号不匹配: ${openBraces} 个 '{' vs ${closeBraces} 个 '}'`,
          };
        }

        return {
          valid: true,
          warnings,
          message: warnings.length > 0 ? `语法正确，但有 ${warnings.length} 个警告` : '语法正确',
        };
      } catch (error: any) {
        return {
          valid: false,
          error: `JavaScript 语法错误: ${error?.message || ''}`,
        };
      }
    },

    // Monaco Editor 配置
    options: {
      ...commonMonacoOptions,
      // JavaScript 特定配置
      quickSuggestions: {
        other: true,
        comments: false,
        strings: false,
      },
      parameterHints: {
        enabled: true,
        cycle: true,
      },
      suggestOnTriggerCharacters: true,
      acceptSuggestionOnCommitCharacter: true,
      tabCompletion: 'on',
      wordBasedSuggestions: 'matchingDocuments',
    },
  },
};

export const demoConfigs = `[
 {
"label": "组件配置",
"params": [
{
"key": "event_level",
"name": "事件紧急程度",
"type": "SELECT",
"required":true,
"default":"level1",
"enum": [
{
"name": "非常紧急",
"key": "level1"
},
{
"name": "一般紧急",
"key": "level2"
}
]
}
]
}
]`;

// EditorCode JSON转换工具方法
export const EditorCodeUtils = {
  /**
   * 将JSON对象转换为格式化的字符串（用于回显到编辑器）
   * @param jsonValue - 要转换的JSON对象
   * @returns 格式化的JSON字符串
   */
  jsonToString: (jsonValue: any): string => {
    // 如果已经是字符串，直接返回
    if (typeof jsonValue === 'string') {
      return jsonValue;
    }

    // 如果是null或undefined，返回空字符串
    if (jsonValue == null) {
      return '';
    }

    try {
      // 使用2个空格缩进格式化JSON
      return JSON.stringify(jsonValue, null, 2);
    } catch {
      // 转换失败时，返回字符串形式
      return String(jsonValue);
    }
  },

  /**
   * 将JSON字符串转换为对象（用于表单提交前处理）
   * @param jsonString - 要解析的JSON字符串
   * @returns 解析结果对象，包含是否成功和数据
   */
  stringToJson: (jsonString: string): { success: boolean; data: any; error?: string } => {
    // 空字符串处理
    if (!jsonString || !jsonString.trim()) {
      return {
        success: false,
        data: null,
        error: 'JSON内容不能为空',
      };
    }

    try {
      const parsed = JSON.parse(jsonString);

      // 检查是否为有效的对象或数组类型
      if (typeof parsed !== 'object') {
        return {
          success: false,
          data: parsed,
          error: 'JSON必须是对象或数组类型',
        };
      }

      return {
        success: true,
        data: parsed,
      };
    } catch (error: any) {
      // 解析具体的错误位置
      const match = error?.message?.match(/position (\d+)/);
      const position = match ? `位置 ${match[1]}` : '';

      return {
        success: false,
        data: jsonString, // 返回原始字符串
        error: `JSON语法错误: ${error?.message || ''} ${position}`.trim(),
      };
    }
  },
};
