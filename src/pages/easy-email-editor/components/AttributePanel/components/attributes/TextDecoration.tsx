import { FC } from 'react';

export interface TextDecorationProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  options?: Array<{ label: string; value: string }>;
}

export const TextDecoration: FC<TextDecorationProps> = ({
  value = 'none',
  onChange,
  onBlur,
  label = 'Text decoration',
  options = [
    { label: 'None', value: 'none' },
    { label: 'Underline', value: 'underline' },
    { label: 'Overline', value: 'overline' },
    { label: 'Line-through', value: 'line-through' },
  ],
}) => {
  return (
    <div>
      <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#666' }}>{label}</label>
      <select
        value={value}
        onChange={(e) => {
          onChange?.(e.target.value);
          onBlur?.(e.target.value);
        }}
        style={{
          width: '100%',
          padding: '8px 12px',
          border: '1px solid #d9d9d9',
          borderRadius: '4px',
          fontSize: '14px',
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
