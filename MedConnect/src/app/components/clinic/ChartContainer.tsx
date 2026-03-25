import { ReactNode } from 'react';

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  height?: number;
}

export function ChartContainer({ title, subtitle, children, height = 300 }: ChartContainerProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
      <div className="mb-4">
        <h3 className="text-base font-semibold" style={{ color: '#4E4D4D' }}>
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
            {subtitle}
          </p>
        )}
      </div>
      <div style={{ height: `${height}px` }}>
        {children}
      </div>
    </div>
  );
}
