import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search, Settings2, List, Calendar } from 'lucide-react';
import { ClinicButton } from '../components/clinic/ClinicButton';

// Types
interface Appointment {
  id: string;
  paciente: string;
  medico: string;
  tipo: string;
  horarioInicio: string;
  horarioFim: string;
  status: 'confirmado' | 'pendente' | 'cancelado';
  observacao?: string;
}

interface AgendaFilter {
  id: string;
  nome: string;
  subtitle: string;
  checked: boolean;
}

// Mock data usando os pacientes do projeto
const mockAppointments: { [key: string]: Appointment[] } = {
  '09/03': [
    {
      id: '1',
      paciente: 'Maria Aparecida Santos',
      medico: 'Dr. João Silva',
      tipo: 'Consulta Geral',
      horarioInicio: '08:30',
      horarioFim: '09:00',
      status: 'confirmado',
    },
    {
      id: '2',
      paciente: 'Carlos Eduardo Oliveira',
      medico: 'Dra. Ana Paula Costa',
      tipo: 'Cardiologia',
      horarioInicio: '09:00',
      horarioFim: '09:30',
      status: 'confirmado',
    },
    {
      id: '3',
      paciente: 'Juliana Rodrigues Lima',
      medico: 'Dr. Pedro Henrique Souza',
      tipo: 'Ortopedia',
      horarioInicio: '14:00',
      horarioFim: '14:30',
      status: 'pendente',
    },
  ],
  '10/03': [
    {
      id: '4',
      paciente: 'Roberto Almeida Santos',
      medico: 'Dr. João Silva',
      tipo: 'Retorno',
      horarioInicio: '10:00',
      horarioFim: '10:30',
      status: 'confirmado',
    },
    {
      id: '5',
      paciente: 'Fernanda Silva Martins',
      medico: 'Dra. Ana Paula Costa',
      tipo: 'Cardiologia',
      horarioInicio: '14:30',
      horarioFim: '15:00',
      status: 'confirmado',
    },
  ],
  '11/03': [
    {
      id: '6',
      paciente: 'José Ricardo Pereira',
      medico: 'Dr. Pedro Henrique Souza',
      tipo: 'Primeira Consulta',
      horarioInicio: '09:00',
      horarioFim: '10:00',
      status: 'confirmado',
    },
    {
      id: '7',
      paciente: 'Maria Aparecida Santos',
      medico: 'Dr. João Silva',
      tipo: 'Retorno',
      horarioInicio: '11:00',
      horarioFim: '11:30',
      status: 'pendente',
    },
  ],
  '12/03': [
    {
      id: '8',
      paciente: 'Carlos Eduardo Oliveira',
      medico: 'Dra. Ana Paula Costa',
      tipo: 'Exame',
      horarioInicio: '08:00',
      horarioFim: '09:00',
      status: 'confirmado',
    },
    {
      id: '9',
      paciente: 'Juliana Rodrigues Lima',
      medico: 'Dr. João Silva',
      tipo: 'Consulta Geral',
      horarioInicio: '12:00',
      horarioFim: '12:30',
      status: 'confirmado',
    },
  ],
  '13/03': [
    {
      id: '10',
      paciente: 'Roberto Almeida Santos',
      medico: 'Dr. Pedro Henrique Souza',
      tipo: 'Ortopedia',
      horarioInicio: '08:00',
      horarioFim: '08:30',
      status: 'confirmado',
    },
    {
      id: '11',
      paciente: 'Fernanda Silva Martins',
      medico: 'Dra. Ana Paula Costa',
      tipo: 'Retorno',
      horarioInicio: '10:00',
      horarioFim: '10:30',
      status: 'pendente',
    },
    {
      id: '12',
      paciente: 'José Ricardo Pereira',
      medico: 'Dr. João Silva',
      tipo: 'Consulta Geral',
      horarioInicio: '15:00',
      horarioFim: '15:30',
      status: 'confirmado',
    },
  ],
  '14/03': [
    {
      id: '13',
      paciente: 'Maria Aparecida Santos',
      medico: 'Dr. João Silva',
      tipo: 'Exame',
      horarioInicio: '08:00',
      horarioFim: '09:00',
      status: 'confirmado',
    },
    {
      id: '14',
      paciente: 'Carlos Eduardo Oliveira',
      medico: 'Dra. Ana Paula Costa',
      tipo: 'Cardiologia',
      horarioInicio: '16:00',
      horarioFim: '16:30',
      status: 'confirmado',
    },
  ],
};

const weekDays = [
  { date: '09/03', day: 'seg', fullDay: 'Segunda' },
  { date: '10/03', day: 'ter', fullDay: 'Terça' },
  { date: '11/03', day: 'qua', fullDay: 'Quarta' },
  { date: '12/03', day: 'qui', fullDay: 'Quinta' },
  { date: '13/03', day: 'sex', fullDay: 'Sexta' },
  { date: '14/03', day: 'sáb', fullDay: 'Sábado' },
];

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
];

export function Schedule() {
  const [agendaFilters, setAgendaFilters] = useState<AgendaFilter[]>([
    { id: '1', nome: 'Agenda Principal', subtitle: 'CLÍNICA GERAL', checked: true },
    { id: '2', nome: 'Agenda Cardiologia', subtitle: 'ESPECIALIDADE', checked: true },
  ]);

  const [viewMode, setViewMode] = useState<'week' | 'day' | 'month' | 'list'>('week');

  const toggleAgendaFilter = (id: string) => {
    setAgendaFilters(prev =>
      prev.map(filter =>
        filter.id === id ? { ...filter, checked: !filter.checked } : filter
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado':
        return '#10B981';
      case 'pendente':
        return '#F59E0B';
      case 'cancelado':
        return '#EF4444';
      default:
        return '#9D9D9D';
    }
  };

  const getAppointmentBackgroundColor = (index: number) => {
    const colors = ['#E8F5E9', '#FFF3E0', '#E3F2FD', '#F3E5F5', '#FFF9C4'];
    return colors[index % colors.length];
  };

  const renderAppointmentBlock = (appointment: Appointment, dayIndex: number) => {
    const startIndex = timeSlots.indexOf(appointment.horarioInicio);
    const endIndex = timeSlots.indexOf(appointment.horarioFim);
    const duration = endIndex - startIndex;

    return (
      <div
        key={appointment.id}
        className="absolute left-0 right-0 mx-1 p-2 rounded border-l-4 cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
        style={{
          top: `${startIndex * 40}px`,
          height: `${duration * 40 - 4}px`,
          backgroundColor: getAppointmentBackgroundColor(dayIndex),
          borderLeftColor: getStatusColor(appointment.status),
          minHeight: '36px',
        }}
      >
        <div className="flex items-start gap-1">
          <div
            className="w-2 h-2 rounded-full mt-1 shrink-0"
            style={{ backgroundColor: getStatusColor(appointment.status) }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: '#4E4D4D' }}>
              {appointment.paciente}
            </p>
            <p className="text-xs truncate" style={{ color: '#9D9D9D' }}>
              {appointment.horarioInicio} - {appointment.horarioFim}
            </p>
            <p className="text-xs truncate" style={{ color: '#9D9D9D' }}>
              {appointment.tipo}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: '#FCFCFC' }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: '#4E4D4D' }}>
              Agendas
            </h1>
            <p className="text-sm mt-1" style={{ color: '#9D9D9D' }}>
              Início / Agendas
            </p>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between">
          {/* Left: Navigation */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                className="p-2 hover:bg-gray-100 rounded transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="p-2 hover:bg-gray-100 rounded transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <button
              className="px-4 py-2 rounded text-sm font-medium"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
            >
              Hoje
            </button>
            <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
              9 - 14 de Mar. De 2026
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <button
              className="px-3 py-2 border border-gray-300 rounded text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <Download size={16} />
              Baixar PDF
            </button>
            <select
              className="px-3 py-2 border border-gray-300 rounded text-sm"
              style={{ color: '#4E4D4D' }}
            >
              <option>Selecione o status</option>
              <option>Confirmado</option>
              <option>Pendente</option>
              <option>Cancelado</option>
            </select>
            <div className="relative">
              <input
                type="text"
                placeholder="Digite o que deseja buscar"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm w-64"
                style={{ color: '#4E4D4D' }}
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9D9D9D' }} />
            </div>
            <button
              className="p-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <Settings2 size={18} />
            </button>
          </div>
        </div>

        {/* View Mode Buttons */}
        <div className="flex items-center gap-2 mt-4">
          <button
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              viewMode === 'month' ? 'text-white' : 'hover:bg-gray-100'
            }`}
            style={viewMode === 'month' ? { backgroundColor: '#E79824', color: '#FFFFFF' } : { color: '#4E4D4D' }}
            onClick={() => setViewMode('month')}
          >
            Mês
          </button>
          <button
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              viewMode === 'week' ? 'text-white' : 'hover:bg-gray-100'
            }`}
            style={viewMode === 'week' ? { backgroundColor: '#E79824', color: '#FFFFFF' } : { color: '#4E4D4D' }}
            onClick={() => setViewMode('week')}
          >
            Semana
          </button>
          <button
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              viewMode === 'day' ? 'text-white' : 'hover:bg-gray-100'
            }`}
            style={viewMode === 'day' ? { backgroundColor: '#E79824', color: '#FFFFFF' } : { color: '#4E4D4D' }}
            onClick={() => setViewMode('day')}
          >
            Dia
          </button>
          <button
            className="px-4 py-2 rounded text-sm font-medium hover:bg-gray-100 transition-colors"
            style={{ color: '#4E4D4D' }}
          >
            Dia por Agenda
          </button>
          <button
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              viewMode === 'list' ? 'text-white' : 'hover:bg-gray-100'
            }`}
            style={viewMode === 'list' ? { backgroundColor: '#E79824', color: '#FFFFFF' } : { color: '#4E4D4D' }}
            onClick={() => setViewMode('list')}
          >
            Lista
          </button>
        </div>
      </div>

      {/* Main Content: Sidebar + Calendar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Agenda Filters */}
        <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
          <div className="space-y-2">
            {agendaFilters.map((filter) => (
              <div
                key={filter.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => toggleAgendaFilter(filter.id)}
              >
                <input
                  type="checkbox"
                  checked={filter.checked}
                  onChange={() => toggleAgendaFilter(filter.id)}
                  className="mt-1"
                  style={{ accentColor: '#E79824' }}
                />
                <div className="flex-1">
                  <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    {filter.nome}
                  </p>
                  <p className="text-xs" style={{ color: '#9D9D9D' }}>
                    {filter.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 overflow-auto">
          <div className="min-w-max">
            {/* Header Row */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
              <div className="flex">
                <div className="w-20 shrink-0 border-r border-gray-200 p-3">
                  <span className="text-xs font-medium" style={{ color: '#9D9D9D' }}>
                    Obs.
                  </span>
                </div>
                {weekDays.map((day) => (
                  <div
                    key={day.date}
                    className="flex-1 min-w-[150px] border-r border-gray-200 p-3 text-center"
                  >
                    <p className="text-xs font-medium" style={{ color: '#4E4D4D' }}>
                      {day.day}. {day.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots Grid */}
            <div className="relative">
              {timeSlots.map((time, timeIndex) => (
                <div key={time} className="flex border-b border-gray-100" style={{ height: '40px' }}>
                  {/* Time Label */}
                  <div className="w-20 shrink-0 border-r border-gray-200 px-3 flex items-center">
                    <span className="text-xs" style={{ color: '#9D9D9D' }}>
                      {time}
                    </span>
                  </div>

                  {/* Day Columns */}
                  {weekDays.map((day) => (
                    <div
                      key={`${day.date}-${time}`}
                      className="flex-1 min-w-[150px] border-r border-gray-200 relative"
                    />
                  ))}
                </div>
              ))}

              {/* Appointment Blocks Overlay */}
              <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
                <div className="flex h-full">
                  <div className="w-20 shrink-0" />
                  {weekDays.map((day, dayIndex) => (
                    <div key={day.date} className="flex-1 min-w-[150px] relative pointer-events-auto">
                      {mockAppointments[day.date]?.map((appointment) =>
                        renderAppointmentBlock(appointment, dayIndex)
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
