import { Clock, User, Stethoscope } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface Appointment {
  id: string;
  horario: string;
  paciente: string;
  medico: string;
  especialidade: string;
  status: 'confirmado' | 'pendente' | 'cancelado';
  sala?: string;
}

interface AppointmentListProps {
  appointments: Appointment[];
  onAppointmentClick?: (appointment: Appointment) => void;
}

export function AppointmentList({ appointments, onAppointmentClick }: AppointmentListProps) {
  return (
    <div className="space-y-3">
      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          onClick={() => onAppointmentClick?.(appointment)}
          className="bg-white p-4 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all cursor-pointer group"
          style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="flex items-center justify-center w-12 h-12 rounded-lg"
                  style={{ backgroundColor: '#FEF3E7' }}
                >
                  <Clock size={20} style={{ color: '#E79824' }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
                      {appointment.horario}
                    </span>
                    <StatusBadge status={appointment.status} />
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5">
                      <User size={14} style={{ color: '#9D9D9D' }} />
                      <span style={{ color: '#4E4D4D' }}>{appointment.paciente}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Stethoscope size={14} style={{ color: '#9D9D9D' }} />
                      <span style={{ color: '#4E4D4D' }}>{appointment.medico}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ml-[60px] flex items-center gap-4 text-xs">
                <span style={{ color: '#9D9D9D' }}>
                  {appointment.especialidade}
                </span>
                {appointment.sala && (
                  <>
                    <span style={{ color: '#9D9D9D' }}>•</span>
                    <span style={{ color: '#9D9D9D' }}>
                      Sala {appointment.sala}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      {appointments.length === 0 && (
        <div className="bg-white p-8 rounded-lg border border-gray-100 text-center">
          <Clock size={32} className="mx-auto mb-2" style={{ color: '#9D9D9D' }} />
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Nenhuma consulta agendada para hoje
          </p>
        </div>
      )}
    </div>
  );
}
