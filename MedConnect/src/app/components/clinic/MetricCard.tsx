import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export function MetricCard({ title, value, icon: Icon, trend, className = '' }: MetricCardProps) {
  return (
    <div 
      className={`bg-white p-6 rounded-xl border border-gray-100 ${className}`}
      style={{ 
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium mb-1" style={{ color: '#9D9D9D' }}>
            {title}
          </p>
          <p className="text-2xl font-semibold mb-2" style={{ color: '#4E4D4D' }}>
            {value}
          </p>
          {trend && (
            <p 
              className="text-xs font-medium"
              style={{ color: trend.isPositive ? '#15803D' : '#991B1B' }}
            >
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: '#FEF3E7' }}
        >
          <Icon size={24} style={{ color: '#E79824' }} />
        </div>
      </div>
    </div>
  );
}
