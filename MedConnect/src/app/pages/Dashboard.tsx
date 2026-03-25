import { useState } from 'react';
import { DashboardMetrics } from '../components/clinic/DashboardMetrics';
import { AppointmentList } from '../components/clinic/AppointmentList';
import { RecentPatientsTable } from '../components/clinic/RecentPatientsTable';
import { QuickActionsPanel } from '../components/clinic/QuickActionsPanel';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { ClinicDatePicker } from '../components/clinic/ClinicDatePicker';
import { ArrowRight, Filter } from 'lucide-react';
import { useBreakpoint } from '../hooks/useBreakpoint';

// Realistic mock data for a medical clinic
const todayAppointments = [
  {
    id: '1',
    horario: '08:30',
    paciente: 'Maria Aparecida Santos',
    medico: 'Dr. João Silva',
    especialidade: 'Clínica Geral',
    status: 'confirmado' as const,
    sala: '201',
  },
  {
    id: '2',
    horario: '09:00',
    paciente: 'Carlos Eduardo Oliveira',
    medico: 'Dra. Ana Paula Costa',
    especialidade: 'Cardiologia',
    status: 'confirmado' as const,
    sala: '305',
  },
  {
    id: '3',
    horario: '09:30',
    paciente: 'Juliana Rodrigues Lima',
    medico: 'Dr. João Silva',
    especialidade: 'Clínica Geral',
    status: 'pendente' as const,
    sala: '201',
  },
  {
    id: '4',
    horario: '10:00',
    paciente: 'Roberto Almeida Santos',
    medico: 'Dr. Pedro Henrique Souza',
    especialidade: 'Ortopedia',
    status: 'confirmado' as const,
    sala: '102',
  },
  {
    id: '5',
    horario: '10:30',
    paciente: 'Fernanda Silva Martins',
    medico: 'Dra. Ana Paula Costa',
    especialidade: 'Cardiologia',
    status: 'cancelado' as const,
    sala: '305',
  },
  {
    id: '6',
    horario: '11:00',
    paciente: 'José Ricardo Pereira',
    medico: 'Dr. João Silva',
    especialidade: 'Retorno',
    status: 'confirmado' as const,
    sala: '201',
  },
];

const recentPatients = [
  {
    id: 'PAC-2847',
    nome: 'Maria Aparecida Santos',
    cpf: '123.456.789-00',
    telefone: '(11) 98765-4321',
    ultimaConsulta: '13/03/2026',
    proximaConsulta: '20/03/2026',
  },
  {
    id: 'PAC-2846',
    nome: 'Carlos Eduardo Oliveira',
    cpf: '987.654.321-00',
    telefone: '(11) 99876-5432',
    ultimaConsulta: '12/03/2026',
    proximaConsulta: '19/03/2026',
  },
  {
    id: 'PAC-2845',
    nome: 'Juliana Rodrigues Lima',
    cpf: '456.789.123-00',
    telefone: '(11) 97654-3210',
    ultimaConsulta: '11/03/2026',
  },
  {
    id: 'PAC-2844',
    nome: 'Roberto Almeida Santos',
    cpf: '321.654.987-00',
    telefone: '(11) 96543-2109',
    ultimaConsulta: '10/03/2026',
    proximaConsulta: '24/03/2026',
  },
  {
    id: 'PAC-2843',
    nome: 'Fernanda Silva Martins',
    cpf: '789.123.456-00',
    telefone: '(11) 95432-1098',
    ultimaConsulta: '09/03/2026',
  },
  {
    id: 'PAC-2842',
    nome: 'José Ricardo Pereira',
    cpf: '654.987.321-00',
    telefone: '(11) 94321-0987',
    ultimaConsulta: '08/03/2026',
    proximaConsulta: '15/03/2026',
  },
];

export function Dashboard() {
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const [isNewAppointmentModalOpen, setIsNewAppointmentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const breakpoint = useBreakpoint();

  const handleSavePatient = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsNewPatientModalOpen(false);
    }, 1500);
  };

  const handleSaveAppointment = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsNewAppointmentModalOpen(false);
    }, 1500);
  };

  const isMobile = breakpoint === 'mobile';
  const isTablet = breakpoint === 'tablet';

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
              Dashboard
            </h1>
            <p className="text-xs md:text-sm" style={{ color: '#9D9D9D' }}>
              Visão geral do sistema de gestão clínica
            </p>
          </div>
        </div>

        {/* Metrics Cards */}
        <DashboardMetrics />

        {/* Main Dashboard Grid - Responsive */}
        <div className={`grid ${isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'} gap-4 md:gap-6`}>
          {/* Left Column - Appointments */}
          <div className={`${!isMobile && !isTablet ? 'col-span-2' : ''} space-y-4 md:space-y-6`}>
            {/* Today's Appointments */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base md:text-lg font-semibold" style={{ color: '#4E4D4D' }}>
                    Agenda do Dia
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    Sexta-feira, 13 de março de 2026
                  </p>
                </div>
                {!isMobile && (
                  <button 
                    className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                    style={{ color: '#E79824' }}
                  >
                    Ver agenda completa
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
              <AppointmentList 
                appointments={todayAppointments}
                onAppointmentClick={(appointment) => console.log('Appointment clicked:', appointment)}
              />
            </section>

            {/* Recent Patients */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base md:text-lg font-semibold" style={{ color: '#4E4D4D' }}>
                    Pedidos Recentes
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    Últimos pedidos atendidos
                  </p>
                </div>
                {!isMobile && (
                  <button 
                    className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Filter size={16} style={{ color: '#9D9D9D' }} />
                    <span className="text-sm" style={{ color: '#4E4D4D' }}>
                      Filtrar
                    </span>
                  </button>
                )}
              </div>
              <RecentPatientsTable 
                patients={recentPatients}
                onPatientClick={(patient) => console.log('Patient clicked:', patient)}
              />
            </section>
          </div>

          {/* Right Column - Quick Actions & Stats */}
          <div className="space-y-4 md:space-y-6">
            {/* Quick Actions */}
            <section>
              <h3 className="text-base md:text-lg font-semibold mb-4" style={{ color: '#4E4D4D' }}>
                Ações Rápidas
              </h3>
              <QuickActionsPanel 
                onCadastrarPaciente={() => setIsNewPatientModalOpen(true)}
                onAgendarConsulta={() => setIsNewAppointmentModalOpen(true)}
                onAbrirProntuario={() => console.log('Abrir prontuário')}
                onEmitirLaudo={() => console.log('Emitir laudo')}
              />
            </section>

            {/* Today's Summary */}
            <section className="bg-white p-4 md:p-5 rounded-lg border border-gray-100">
              <h3 className="text-sm font-semibold mb-4" style={{ color: '#4E4D4D' }}>
                Resumo de Hoje
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#9D9D9D' }}>
                    Total de consultas
                  </span>
                  <span className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    28
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#9D9D9D' }}>
                    Confirmadas
                  </span>
                  <span className="text-sm font-semibold" style={{ color: '#10B981' }}>
                    24
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#9D9D9D' }}>
                    Pendentes
                  </span>
                  <span className="text-sm font-semibold" style={{ color: '#F59E0B' }}>
                    3
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#9D9D9D' }}>
                    Canceladas
                  </span>
                  <span className="text-sm font-semibold" style={{ color: '#EF4444' }}>
                    1
                  </span>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                      Taxa de comparecimento
                    </span>
                    <span className="text-sm font-semibold" style={{ color: '#E79824' }}>
                      96%
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Upcoming Events */}
            <section className="bg-white p-4 md:p-5 rounded-lg border border-gray-100">
              <h3 className="text-sm font-semibold mb-4" style={{ color: '#4E4D4D' }}>
                Próximos Eventos
              </h3>
              <div className="space-y-3">
                <div className="pb-3 border-b border-gray-100">
                  <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                    Segunda-feira, 16/03
                  </p>
                  <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    Reunião de equipe médica
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    14:00 - Sala de reuniões
                  </p>
                </div>
                <div className="pb-3 border-b border-gray-100">
                  <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                    Quarta-feira, 18/03
                  </p>
                  <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    Treinamento novo sistema
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    09:00 - Auditório
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                    Sexta-feira, 20/03
                  </p>
                  <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    Inventário de medicamentos
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                    10:00 - Farmácia
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* New Patient Modal */}
      <ClinicModal
        isOpen={isNewPatientModalOpen}
        onClose={() => setIsNewPatientModalOpen(false)}
        title="Novo Paciente"
        size="lg"
        footer={
          <>
            <ClinicButton 
              variant="secondary" 
              onClick={() => setIsNewPatientModalOpen(false)}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton 
              variant="primary" 
              onClick={handleSavePatient}
              isLoading={isLoading}
            >
              Salvar Paciente
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicInput
              label="Nome Completo"
              placeholder="Nome completo do paciente"
            />
            <ClinicInput
              label="CPF"
              placeholder="000.000.000-00"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicDatePicker label="Data de Nascimento" />
            <ClinicSelect
              label="Sexo"
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'M', label: 'Masculino' },
                { value: 'F', label: 'Feminino' },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicInput
              label="Telefone"
              placeholder="(00) 00000-0000"
            />
            <ClinicInput
              label="E-mail"
              type="email"
              placeholder="paciente@email.com"
            />
          </div>
          <ClinicInput
            label="Endereço Completo"
            placeholder="Rua, número, complemento, bairro"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicInput
              label="CEP"
              placeholder="00000-000"
            />
            <ClinicSelect
              label="Convênio"
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'particular', label: 'Particular' },
                { value: 'unimed', label: 'Unimed' },
                { value: 'sulamerica', label: 'SulAmérica' },
                { value: 'bradesco', label: 'Bradesco Saúde' },
                { value: 'amil', label: 'Amil' },
              ]}
            />
          </div>
        </div>
      </ClinicModal>

      {/* New Appointment Modal */}
      <ClinicModal
        isOpen={isNewAppointmentModalOpen}
        onClose={() => setIsNewAppointmentModalOpen(false)}
        title="Agendar Nova Consulta"
        size="lg"
        footer={
          <>
            <ClinicButton 
              variant="secondary" 
              onClick={() => setIsNewAppointmentModalOpen(false)}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton 
              variant="primary" 
              onClick={handleSaveAppointment}
              isLoading={isLoading}
            >
              Confirmar Agendamento
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <ClinicInput
            label="Buscar Paciente"
            placeholder="Digite o nome ou CPF do paciente"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicSelect
              label="Médico"
              options={[
                { value: '', label: 'Selecione o médico...' },
                { value: 'dr-joao', label: 'Dr. João Silva - Clínica Geral' },
                { value: 'dra-ana', label: 'Dra. Ana Paula Costa - Cardiologia' },
                { value: 'dr-pedro', label: 'Dr. Pedro Henrique Souza - Ortopedia' },
              ]}
            />
            <ClinicSelect
              label="Tipo de Consulta"
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'primeira', label: 'Primeira Consulta' },
                { value: 'retorno', label: 'Retorno' },
                { value: 'urgencia', label: 'Urgência' },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ClinicDatePicker label="Data da Consulta" />
            <ClinicSelect
              label="Horário"
              options={[
                { value: '', label: 'Selecione o horário...' },
                { value: '08:00', label: '08:00' },
                { value: '08:30', label: '08:30' },
                { value: '09:00', label: '09:00' },
                { value: '09:30', label: '09:30' },
                { value: '10:00', label: '10:00' },
                { value: '10:30', label: '10:30' },
                { value: '11:00', label: '11:00' },
              ]}
            />
          </div>
          <ClinicSelect
            label="Sala"
            options={[
              { value: '', label: 'Selecione a sala...' },
              { value: '201', label: 'Sala 201 - Consultório 1' },
              { value: '305', label: 'Sala 305 - Cardiologia' },
              { value: '102', label: 'Sala 102 - Ortopedia' },
            ]}
          />
          <ClinicInput
            label="Observações"
            placeholder="Informações adicionais sobre a consulta"
          />
        </div>
      </ClinicModal>
    </main>
  );
}