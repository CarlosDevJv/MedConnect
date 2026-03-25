interface StatusBadgeProps {
  status: 'confirmado' | 'pendente' | 'cancelado';
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const statusConfig = {
    confirmado: {
      bg: '#DCFCE7',
      text: '#15803D',
      label: 'Confirmado',
    },
    pendente: {
      bg: '#FEF3C7',
      text: '#92400E',
      label: 'Pendente',
    },
    cancelado: {
      bg: '#FEE2E2',
      text: '#991B1B',
      label: 'Cancelado',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${className}`}
      style={{
        backgroundColor: config.bg,
        color: config.text,
      }}
    >
      {config.label}
    </span>
  );
}
