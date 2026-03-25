import { Calendar, User, FileText, Activity } from 'lucide-react';

interface ReportActivity {
  id: string;
  paciente: string;
  medico: string;
  dataConsulta: string;
  tipoAtendimento: string;
  status: 'realizada' | 'agendada' | 'cancelada';
}

interface ReportTableProps {
  activities: ReportActivity[];
}

const getStatusConfig = (status: ReportActivity['status']) => {
  const configs = {
    realizada: {
      bg: '#F0FDF4',
      text: '#10B981',
      label: 'Realizada',
    },
    agendada: {
      bg: '#EFF6FF',
      text: '#3B82F6',
      label: 'Agendada',
    },
    cancelada: {
      bg: '#FEE2E2',
      text: '#EF4444',
      label: 'Cancelada',
    },
  };
  return configs[status];
};

export function ReportTable({ activities }: ReportTableProps) {
  if (activities.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
        <Activity size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
          Nenhuma atividade encontrada
        </p>
        <p className="text-xs" style={{ color: '#9D9D9D' }}>
          Ajuste os filtros para visualizar os dados
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: '#FCFCFC', borderBottom: '2px solid #F5F5F5' }}>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Paciente
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Médico
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Data da Consulta
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Tipo de Atendimento
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity, index) => {
              const statusConfig = getStatusConfig(activity.status);

              return (
                <tr
                  key={activity.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  style={{ borderBottom: index === activities.length - 1 ? 'none' : undefined }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: '#F5F5F5' }}>
                        <User size={16} style={{ color: '#9D9D9D' }} />
                      </div>
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {activity.paciente}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {activity.medico}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} style={{ color: '#9D9D9D' }} />
                      <p className="text-sm" style={{ color: '#4E4D4D' }}>
                        {activity.dataConsulta}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileText size={14} style={{ color: '#9D9D9D' }} />
                      <p className="text-sm" style={{ color: '#4E4D4D' }}>
                        {activity.tipoAtendimento}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: statusConfig.bg,
                        color: statusConfig.text,
                      }}
                    >
                      {statusConfig.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
