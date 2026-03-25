import { MoreVertical, Phone, FileText } from 'lucide-react';

interface Patient {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  ultimaConsulta: string;
  proximaConsulta?: string;
}

interface RecentPatientsTableProps {
  patients: Patient[];
  onPatientClick?: (patient: Patient) => void;
}

export function RecentPatientsTable({ patients, onPatientClick }: RecentPatientsTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: '#FCFCFC', borderBottom: '1px solid #F0F0F0' }}>
              <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Nome do Paciente
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                CPF
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Telefone
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Última Consulta
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Próxima Consulta
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {patients.map((patient) => (
              <tr
                key={patient.id}
                onClick={() => onPatientClick?.(patient)}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium"
                      style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
                    >
                      {patient.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                      {patient.nome}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.cpf}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <Phone size={14} style={{ color: '#9D9D9D' }} />
                    <span className="text-sm" style={{ color: '#4E4D4D' }}>
                      {patient.telefone}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.ultimaConsulta}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm" style={{ color: patient.proximaConsulta ? '#4E4D4D' : '#9D9D9D' }}>
                    {patient.proximaConsulta || '—'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      title="Ver prontuário"
                    >
                      <FileText size={16} style={{ color: '#9D9D9D' }} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    >
                      <MoreVertical size={16} style={{ color: '#9D9D9D' }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {patients.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Nenhum paciente encontrado
          </p>
        </div>
      )}
    </div>
  );
}
