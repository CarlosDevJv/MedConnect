import { ReactNode } from 'react';

interface SettingsPanelProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function SettingsPanel({ title, description, children }: SettingsPanelProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-6" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-1" style={{ color: '#4E4D4D' }}>
          {title}
        </h2>
        {description && (
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
