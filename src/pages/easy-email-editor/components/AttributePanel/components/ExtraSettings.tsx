import { FC } from 'react';
import { InputField } from './InputField';

export interface ExtraSettingsProps {
  // 额外属性
  className?: string;
  title?: string;
  alt?: string;

  // 显示控制
  showClassName?: boolean;
  showTitle?: boolean;
  showAlt?: boolean;

  // 回调函数
  onClassNameChange?: (value: string) => void;
  onTitleChange?: (value: string) => void;
  onAltChange?: (value: string) => void;

  // Blur 回调
  onClassNameBlur?: (value: string) => void;
  onTitleBlur?: (value: string) => void;
  onAltBlur?: (value: string) => void;
}

export const ExtraSettings: FC<ExtraSettingsProps> = ({
  className = '',
  title = '',
  alt = '',

  showClassName = true,
  showTitle = false,
  showAlt = false,

  onClassNameChange,
  onTitleChange,
  onAltChange,

  onClassNameBlur,
  onTitleBlur,
  onAltBlur,
}) => {
  return (
    <div>
      {showClassName && (
        <InputField
          label="Class name"
          value={className}
          onChange={(value) => onClassNameChange?.(value)}
          onBlur={(value) => onClassNameBlur?.(value)}
          placeholder="my-custom-class"
        />
      )}

      {showTitle && (
        <InputField
          label="title"
          value={title}
          onChange={(value) => onTitleChange?.(value)}
          onBlur={(value) => onTitleBlur?.(value)}
          placeholder="Title text"
        />
      )}

      {showAlt && (
        <InputField
          label="alt"
          value={alt}
          onChange={(value) => onAltChange?.(value)}
          onBlur={(value) => onAltBlur?.(value)}
          placeholder="Alternative text"
        />
      )}
    </div>
  );
};
