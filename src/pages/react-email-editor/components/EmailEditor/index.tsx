import React, { forwardRef, useImperativeHandle } from 'react';
import EmailEditor from 'react-email-editor';
import { EmailEditorProps, EmailEditorRef } from '../../types';
import { DEFAULT_EDITOR_CONFIG } from '../../configs';
import classNames from 'classnames';
import styles from './index.module.less';

/**
 * 邮件编辑器组件
 * 封装react-email-editor，提供统一的配置和样式
 */
const EmailEditorComponent = forwardRef<EmailEditorRef, EmailEditorProps>(
  ({ config = DEFAULT_EDITOR_CONFIG, onDesignLoad, onLoad, onReady, style, minHeight = 700, className }, ref) => {
    // 编辑器引用
    const editorRef = React.useRef<any>(null);

    // 暴露编辑器实例给父组件
    useImperativeHandle(ref, () => ({
      editor: editorRef.current?.editor || null,
    }));

    /**
     * 编辑器加载完成回调
     */
    const handleLoad = () => {
      // 邮件编辑器加载完成
      onLoad?.();
    };

    /**
     * 编辑器准备就绪回调
     */
    const handleReady = () => {
      // 邮件编辑器准备就绪

      // 设置合并标签
      if (config.mergeTags && editorRef.current?.editor?.setMergeTags) {
        editorRef.current.editor.setMergeTags(config.mergeTags);
      }

      onReady?.();
    };

    /**
     * 设计加载回调
     */
    const handleDesignLoad = (data: any) => {
      // 设计已加载
      onDesignLoad?.(data);
    };

    return (
      <div className={classNames(styles.emailEditorWrapper, className)} style={{ minHeight, ...style }}>
        <EmailEditor
          ref={editorRef}
          onLoad={handleLoad}
          onReady={handleReady}
          onDesignLoad={handleDesignLoad}
          options={{
            projectId: config.projectId,
            tools: config.tools,
            editor: config.editor,
            appearance: config.appearance,
            displayMode: config.displayMode,
            locale: config.locale,
          }}
          style={{
            width: '100%',
            height: '100%',
            minHeight: minHeight,
          }}
        />
      </div>
    );
  },
);

EmailEditorComponent.displayName = 'EmailEditorComponent';

export default EmailEditorComponent;
