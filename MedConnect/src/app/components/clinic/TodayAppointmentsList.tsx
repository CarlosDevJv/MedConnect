import { FileText, Edit, XCircle, Clock, User, MoreVertical } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface Appointment {
  id: string;
  horario: string;
  paciente: string;
  medico: string;
  tipo: string;
  status: 'confirmado' | 'pendente' | 'cancelado';
}

interface TodayAppointmentsListProps {
  appointments: Appointment[];
  onOpenRecord?: (appointment: Appointment) => void;
  onEditAppointment?: (appointment: Appointment) => void;
  onCancelAppointment?: (appointment: Appointment) => void;
}

export function TodayAppointmentsList({
  appointments,
  onOpenRecord,
  onEditAppointment,
  onCancelAppointment,
}: TodayAppointmentsListProps) {
  return (
    <div className="space-y-3">
      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          className="bg-white p-4 rounded-lg border border-gray-100"
          style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock size={16} style={{ color: '#E79824' }} />
              <span className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                {appointment.horario}
              </span>
            </div>
            <StatusBadge status={appointment.status} />
          </div>

          {/* Patient Info */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1">
              <User size={14} style={{ color: '#9D9D9D' }} />
              <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                {appointment.paciente}
              </span>
            </div>
            <div className="ml-5 space-y-0.5">
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                {appointment.medico}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                {appointment.tipo}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
            <button
              onClick={() => onOpenRecord?.(appointment)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <FileText size={14} />
              Prontuário
            </button>
            <button
              onClick={() => onEditAppointment?.(appointment)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <Edit size={14} />
              Editar
            </button>
            <button
              onClick={() => onCancelAppointment?.(appointment)}
              className="flex items-center justify-center px-3 py-2 text-xs font-medium rounded-lg hover:bg-red-50 transition-colors"
              style={{ color: '#EF4444' }}
            >
              <XCircle size={14} />
            </button>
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
