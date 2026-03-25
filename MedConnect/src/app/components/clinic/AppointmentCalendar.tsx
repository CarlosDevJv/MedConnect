import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Appointment {
  id: string;
  time: string;
  patient: string;
  type: string;
  status: 'confirmado' | 'pendente' | 'cancelado';
}

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onAppointmentClick?: (appointment: Appointment) => void;
}

export function AppointmentCalendar({ appointments, onAppointmentClick }: AppointmentCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const today = new Date();
  const isCurrentMonth = 
    currentDate.getMonth() === today.getMonth() && 
    currentDate.getFullYear() === today.getFullYear();

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <ChevronLeft size={18} style={{ color: '#4E4D4D' }} />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <ChevronRight size={18} style={{ color: '#4E4D4D' }} />
          </button>
        </div>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold py-2"
            style={{ color: '#9D9D9D' }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const isToday = 
            isCurrentMonth && 
            day === today.getDate();
          
          return (
            <button
              key={day}
              className={`aspect-square p-2 rounded-lg text-sm font-medium transition-colors ${
                isToday
                  ? 'text-white'
                  : 'hover:bg-gray-50'
              }`}
              style={
                isToday
                  ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                  : { color: '#4E4D4D' }
              }
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Today's Appointments */}
      {appointments.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#4E4D4D' }}>
            Consultas de Hoje
          </h4>
          <div className="space-y-2">
            {appointments.map((appointment) => (
              <button
                key={appointment.id}
                onClick={() => onAppointmentClick?.(appointment)}
                className="w-full p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    {appointment.time}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      appointment.status === 'confirmado'
                        ? 'bg-green-100 text-green-700'
                        : appointment.status === 'pendente'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {appointment.status === 'confirmado'
                      ? 'Confirmado'
                      : appointment.status === 'pendente'
                      ? 'Pendente'
                      : 'Cancelado'}
                  </span>
                </div>
                <p className="text-sm" style={{ color: '#4E4D4D' }}>
                  {appointment.patient}
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                  {appointment.type}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
