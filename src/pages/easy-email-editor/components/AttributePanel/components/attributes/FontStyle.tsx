import { FC } from 'react';

export interface FontStyleProps {
  value?: 'normal' | 'italic';
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  options?: Array<{ label: string; value: string }>;
}

export const FontStyle: FC<FontStyleProps> = ({
  value = 'normal',
  onChange,
  onBlur,
  label = 'Font style',
  options = [
    { label: 'Normal', value: 'normal' },
    { label: 'Italic', value: 'italic' },
  ],
}) => {
  return (
    <div>
      <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>{label}</label>
      <div style={{ display: 'flex', gap: '16px' }}>
        {options.map((option) => (
          <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <input
              type="radio"
              name="font-style"
              value={option.value}
              checked={value === option.value}
              onChange={(e) => {
                onChange?.(e.target.value);
                onBlur?.(e.target.value);
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
};
