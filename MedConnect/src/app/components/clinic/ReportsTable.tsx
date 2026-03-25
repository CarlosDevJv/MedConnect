import { Eye, Edit, Download, FileText } from 'lucide-react';

interface MedicalReport {
  id: string;
  paciente: string;
  tipoExame: string;
  medicoResponsavel: string;
  dataLaudo: string;
  status: 'rascunho' | 'finalizado';
}

interface ReportsTableProps {
  reports: MedicalReport[];
  onView?: (report: MedicalReport) => void;
  onEdit?: (report: MedicalReport) => void;
  onDownload?: (report: MedicalReport) => void;
}

const getStatusConfig = (status: MedicalReport['status']) => {
  const configs = {
    rascunho: {
      bg: '#FEF3E7',
      text: '#E79824',
      label: 'Rascunho',
    },
    finalizado: {
      bg: '#F0FDF4',
      text: '#10B981',
      label: 'Finalizado',
    },
  };
  return configs[status];
};

export function ReportsTable({ reports, onView, onEdit, onDownload }: ReportsTableProps) {
  if (reports.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
        <FileText size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
          Nenhum laudo encontrado
        </p>
        <p className="text-xs" style={{ color: '#9D9D9D' }}>
          Crie o primeiro laudo médico do sistema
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
                Tipo de Exame
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Médico Responsável
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Data do Laudo
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => {
              const statusConfig = getStatusConfig(report.status);

              return (
                <tr
                  key={report.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors group"
                  style={{ borderBottom: index === reports.length - 1 ? 'none' : undefined }}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                      {report.paciente}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {report.tipoExame}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {report.medicoResponsavel}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {report.dataLaudo}
                    </p>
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
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onView?.(report)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Visualizar"
                      >
                        <Eye size={16} style={{ color: '#4E4D4D' }} />
                      </button>
                      <button
                        onClick={() => onEdit?.(report)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={16} style={{ color: '#4E4D4D' }} />
                      </button>
                      {report.status === 'finalizado' && (
                        <button
                          onClick={() => onDownload?.(report)}
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="Baixar PDF"
                        >
                          <Download size={16} style={{ color: '#10B981' }} />
                        </button>
                      )}
                    </div>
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
