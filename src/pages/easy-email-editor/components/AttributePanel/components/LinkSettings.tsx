import { FC } from 'react';
import { InputField } from './InputField';

export interface LinkSettingsProps {
  // 链接属性
  href?: string;
  target?: string;

  // 显示控制
  showHref?: boolean;
  showTarget?: boolean;

  // 目标选项
  targetOptions?: Array<{ label: string; value: string }>;

  // 回调函数
  onHrefChange?: (value: string) => void;
  onTargetChange?: (value: string) => void;

  // Blur 回调
  onHrefBlur?: (value: string) => void;
  onTargetBlur?: (value: string) => void;
}

export const LinkSettings: FC<LinkSettingsProps> = ({
  href = '',
  target = '_blank',

  showHref = true,
  showTarget = true,

  targetOptions = [
    { label: '_self', value: '_self' },
    { label: '_blank', value: '_blank' },
    { label: '_parent', value: '_parent' },
    { label: '_top', value: '_top' },
  ],

  onHrefChange,
  onTargetChange,

  onHrefBlur,
  onTargetBlur,
}) => {
  return (
    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
      {showHref && (
        <div style={{ flex: 1 }}>
          <InputField
            label="Href"
            value={href}
            onChange={(value) => onHrefChange?.(value)}
            onBlur={(value) => onHrefBlur?.(value)}
            type="url"
            placeholder="https://example.com"
          />
        </div>
      )}

      {showTarget && (
        <div style={{ flex: '0 0 120px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>Target</label>
          <select
            value={target}
            onChange={(e) => {
              onTargetChange?.(e.target.value);
              onTargetBlur?.(e.target.value);
            }}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          >
            {targetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};
