import { FC, useState, ReactNode } from 'react';

export interface CollapsePanelProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export const CollapsePanel: FC<CollapsePanelProps> = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div style={{ borderBottom: '1px solid #e6e6e6' }}>
      <div
        style={{
          padding: '12px 16px',
          background: '#f8f9fa',
          fontWeight: 500,
          fontSize: '14px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▶</span>
        {title}
      </div>

      {isOpen && <div style={{ padding: '16px' }}>{children}</div>}
    </div>
  );
};
