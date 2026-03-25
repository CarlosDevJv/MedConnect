import { LucideIcon } from 'lucide-react';

interface FinanceCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  color: 'green' | 'blue' | 'orange' | 'red';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const colorConfig = {
  green: {
    bg: '#F0FDF4',
    iconBg: '#10B981',
    text: '#10B981',
  },
  blue: {
    bg: '#EFF6FF',
    iconBg: '#3B82F6',
    text: '#3B82F6',
  },
  orange: {
    bg: '#FEF3E7',
    iconBg: '#E79824',
    text: '#E79824',
  },
  red: {
    bg: '#FEE2E2',
    iconBg: '#EF4444',
    text: '#EF4444',
  },
};

export function FinanceCard({ title, value, subtitle, icon: Icon, color, trend }: FinanceCardProps) {
  const colors = colorConfig[color];

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium mb-1" style={{ color: '#9D9D9D' }}>
            {title}
          </p>
          <h3 className="text-2xl font-bold" style={{ color: '#4E4D4D' }}>
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: colors.bg }}>
          <Icon size={24} style={{ color: colors.iconBg }} />
        </div>
      </div>

      {trend && (
        <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
          <div className={`text-xs font-semibold ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </div>
          <p className="text-xs" style={{ color: '#9D9D9D' }}>
            vs. mês anterior
          </p>
        </div>
      )}
    </div>
  );
}
