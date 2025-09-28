import { FC } from 'react';

export interface AlignProps {
  value?: 'left' | 'center' | 'right';
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  options?: Array<{ label: string; value: string }>;
}

export const Align: FC<AlignProps> = ({
  value = 'left',
  onChange,
  onBlur,
  label = 'Align',
  options = [
    { label: 'left', value: 'left' },
    { label: 'center', value: 'center' },
    { label: 'right', value: 'right' },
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
              name="align"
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
