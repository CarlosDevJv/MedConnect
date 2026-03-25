import { Users, Calendar, CheckCircle, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

interface Metric {
  label: string;
  value: string;
  icon: React.ElementType;
  trend?: {
    value: string;
    isUp: boolean;
  };
  iconBg: string;
  iconColor: string;
}

export function DashboardMetrics() {
  const metrics: Metric[] = [
    {
      label: 'Pedidos Cadastrados',
      value: '2.847',
      icon: Users,
      trend: { value: '+12%', isUp: true },
      iconBg: '#EEF2FF',
      iconColor: '#6366F1',
    },
    {
      label: 'Consultas Hoje',
      value: '28',
      icon: Calendar,
      trend: { value: '+5', isUp: true },
      iconBg: '#FEF3E7',
      iconColor: '#E79824',
    },
    {
      label: 'Consultas Confirmadas',
      value: '24',
      icon: CheckCircle,
      trend: { value: '85%', isUp: true },
      iconBg: '#DCFCE7',
      iconColor: '#10B981',
    },
    {
      label: 'Faturamento do Mês',
      value: 'R$ 128.450',
      trend: { value: '+18%', isUp: true },
      icon: DollarSign,
      iconBg: '#F0FDF4',
      iconColor: '#15803D',
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const TrendIcon = metric.trend?.isUp ? TrendingUp : TrendingDown;
        
        return (
          <div
            key={index}
            className="bg-white p-5 rounded-lg border border-gray-100"
            style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: metric.iconBg }}
              >
                <Icon size={22} style={{ color: metric.iconColor }} />
              </div>
              {metric.trend && (
                <div className="flex items-center gap-1">
                  <TrendIcon 
                    size={14} 
                    style={{ 
                      color: metric.trend.isUp ? '#10B981' : '#EF4444' 
                    }} 
                  />
                  <span 
                    className="text-xs font-medium"
                    style={{ 
                      color: metric.trend.isUp ? '#10B981' : '#EF4444' 
                    }}
                  >
                    {metric.trend.value}
                  </span>
                </div>
              )}
            </div>
            <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
              {metric.label}
            </p>
            <p className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
              {metric.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}