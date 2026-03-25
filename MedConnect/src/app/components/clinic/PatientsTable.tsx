import { Calendar, Edit, FileText, MoreVertical, User } from 'lucide-react';
import { useState } from 'react';

interface Patient {
  id: string;
  foto?: string;
  nome: string;
  cpf: string;
  telefone: string;
  dataNascimento: string;
  ultimaConsulta: string;
  status: 'ativo' | 'inativo' | 'agendado';
  convenio?: string;
}

interface PatientsTableProps {
  patients: Patient[];
  onViewRecord?: (patient: Patient) => void;
  onScheduleAppointment?: (patient: Patient) => void;
  onEditPatient?: (patient: Patient) => void;
}

export function PatientsTable({ 
  patients, 
  onViewRecord,
  onScheduleAppointment,
  onEditPatient 
}: PatientsTableProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const getStatusBadge = (status: Patient['status']) => {
    const configs = {
      ativo: { bg: '#DCFCE7', text: '#15803D', label: 'Ativo' },
      inativo: { bg: '#FEE2E2', text: '#991B1B', label: 'Inativo' },
      agendado: { bg: '#DBEAFE', text: '#1E40AF', label: 'Agendado' },
    };

    const config = configs[status];

    return (
      <span
        className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
        style={{
          backgroundColor: config.bg,
          color: config.text,
        }}
      >
        {config.label}
      </span>
    );
  };

  const toggleMenu = (patientId: string) => {
    setOpenMenuId(openMenuId === patientId ? null : patientId);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: '#FCFCFC', borderBottom: '1px solid #F0F0F0' }}>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Paciente
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                CPF
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Telefone
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Data de Nascimento
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Última Consulta
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Status
              </th>
              <th className="px-4 py-3.5 text-right text-xs font-semibold" style={{ color: '#4E4D4D' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {patients.map((patient) => (
              <tr
                key={patient.id}
                className="hover:bg-gray-50 transition-colors"
              >
                {/* Patient Photo & Name */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {patient.foto ? (
                      <img
                        src={patient.foto}
                        alt={patient.nome}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
                        style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
                      >
                        {patient.nome.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {patient.nome}
                      </p>
                      {patient.convenio && (
                        <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                          {patient.convenio}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* CPF */}
                <td className="px-4 py-4">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.cpf}
                  </span>
                </td>

                {/* Phone */}
                <td className="px-4 py-4">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.telefone}
                  </span>
                </td>

                {/* Birth Date */}
                <td className="px-4 py-4">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.dataNascimento}
                  </span>
                </td>

                {/* Last Consultation */}
                <td className="px-4 py-4">
                  <span className="text-sm" style={{ color: '#4E4D4D' }}>
                    {patient.ultimaConsulta}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  {getStatusBadge(patient.status)}
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onViewRecord?.(patient)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Ver prontuário"
                    >
                      <FileText size={16} style={{ color: '#9D9D9D' }} />
                    </button>
                    <button
                      onClick={() => onScheduleAppointment?.(patient)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Agendar consulta"
                    >
                      <Calendar size={16} style={{ color: '#9D9D9D' }} />
                    </button>
                    <button
                      onClick={() => onEditPatient?.(patient)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Editar cadastro"
                    >
                      <Edit size={16} style={{ color: '#9D9D9D' }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {patients.length === 0 && (
        <div className="py-16 text-center">
          <User size={40} className="mx-auto mb-3" style={{ color: '#9D9D9D' }} />
          <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
            Nenhum paciente encontrado
          </p>
          <p className="text-xs" style={{ color: '#9D9D9D' }}>
            Tente ajustar os filtros ou realizar uma nova busca
          </p>
        </div>
      )}
    </div>
  );
}
