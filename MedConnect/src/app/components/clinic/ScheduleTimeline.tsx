import { Clock } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface TimeSlot {
  time: string;
  appointment?: {
    id: string;
    paciente: string;
    medico: string;
    tipo: string;
    status: 'confirmado' | 'pendente' | 'cancelado';
    sala: string;
    duracao: number; // in minutes
  };
}

interface ScheduleTimelineProps {
  slots: TimeSlot[];
  onAppointmentClick?: (appointment: TimeSlot['appointment']) => void;
}

export function ScheduleTimeline({ slots, onAppointmentClick }: ScheduleTimelineProps) {
  return (
    <div className="space-y-2">
      {slots.map((slot, index) => (
        <div key={index} className="flex gap-4">
          {/* Time Label */}
          <div className="w-20 flex-shrink-0 pt-3">
            <div className="flex items-center gap-2">
              <Clock size={14} style={{ color: '#9D9D9D' }} />
              <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                {slot.time}
              </span>
            </div>
          </div>

          {/* Appointment Slot */}
          <div className="flex-1">
            {slot.appointment ? (
              <button
                onClick={() => onAppointmentClick?.(slot.appointment)}
                className="w-full text-left bg-white p-4 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all"
                style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                        {slot.appointment.paciente}
                      </h4>
                      <StatusBadge status={slot.appointment.status} />
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span style={{ color: '#9D9D9D' }}>
                        Dr. {slot.appointment.medico}
                      </span>
                      <span style={{ color: '#9D9D9D' }}>•</span>
                      <span style={{ color: '#9D9D9D' }}>
                        {slot.appointment.tipo}
                      </span>
                      <span style={{ color: '#9D9D9D' }}>•</span>
                      <span style={{ color: '#9D9D9D' }}>
                        Sala {slot.appointment.sala}
                      </span>
                    </div>
                  </div>
                  <div 
                    className="px-2 py-1 rounded text-xs font-medium"
                    style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
                  >
                    {slot.appointment.duracao} min
                  </div>
                </div>
              </button>
            ) : (
              <div 
                className="w-full h-16 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center hover:border-[#E79824] hover:bg-gray-50 transition-all cursor-pointer"
              >
                <span className="text-xs" style={{ color: '#9D9D9D' }}>
                  Horário disponível
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
