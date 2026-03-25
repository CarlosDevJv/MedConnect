import { useState } from 'react';
import { Save } from 'lucide-react';
import { SettingsMenu } from '../components/clinic/SettingsMenu';
import { SettingsPanel } from '../components/clinic/SettingsPanel';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { ClinicButton } from '../components/clinic/ClinicButton';

export function Settings() {
  const [activeSection, setActiveSection] = useState('clinica');

  // Clinic settings
  const [clinicName, setClinicName] = useState('ClinicPro - Centro Médico');
  const [clinicAddress, setClinicAddress] = useState('Av. Paulista, 1000 - São Paulo, SP');
  const [clinicPhone, setClinicPhone] = useState('(11) 3000-0000');
  const [clinicEmail, setClinicEmail] = useState('contato@clinicpro.com.br');

  // Hours settings
  const [mondayStart, setMondayStart] = useState('08:00');
  const [mondayEnd, setMondayEnd] = useState('18:00');

  const handleSaveClinic = () => {
    alert('Configurações da clínica salvas com sucesso!');
  };

  const handleSaveHours = () => {
    alert('Horários de atendimento salvos com sucesso!');
  };

  const handleSaveConsultations = () => {
    alert('Tipos de consulta salvos com sucesso!');
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'clinica':
        return (
          <SettingsPanel
            title="Perfil da Clínica"
            description="Informações gerais sobre a clínica"
          >
            <div className="space-y-4">
              <ClinicInput
                label="Nome da Clínica"
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
                placeholder="Digite o nome da clínica"
              />
              <ClinicInput
                label="Endereço"
                value={clinicAddress}
                onChange={(e) => setClinicAddress(e.target.value)}
                placeholder="Digite o endereço completo"
              />
              <div className="grid grid-cols-2 gap-4">
                <ClinicInput
                  label="Telefone"
                  value={clinicPhone}
                  onChange={(e) => setClinicPhone(e.target.value)}
                  placeholder="(00) 0000-0000"
                />
                <ClinicInput
                  label="E-mail"
                  type="email"
                  value={clinicEmail}
                  onChange={(e) => setClinicEmail(e.target.value)}
                  placeholder="contato@clinica.com.br"
                />
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-end gap-3">
                  <ClinicButton variant="secondary">
                    Cancelar
                  </ClinicButton>
                  <ClinicButton
                    variant="primary"
                    icon={<Save size={18} />}
                    onClick={handleSaveClinic}
                  >
                    Salvar Alterações
                  </ClinicButton>
                </div>
              </div>
            </div>
          </SettingsPanel>
        );

      case 'usuarios':
        return (
          <SettingsPanel
            title="Usuários e Permissões"
            description="Gerencie usuários e suas permissões no sistema"
          >
            <div className="space-y-4">
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#EFF6FF' }}>
                <p className="text-sm" style={{ color: '#3B82F6' }}>
                  Atualmente há 4 usuários cadastrados no sistema.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Dr. João Silva', role: 'Médico', status: 'Ativo' },
                  { name: 'Dra. Ana Paula Costa', role: 'Médico', status: 'Ativo' },
                  { name: 'Dr. Pedro Henrique', role: 'Médico', status: 'Ativo' },
                  { name: 'Maria Secretária', role: 'Recepção', status: 'Ativo' },
                ].map((user, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {user.name}
                      </p>
                      <p className="text-xs" style={{ color: '#9D9D9D' }}>
                        {user.role}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: '#F0FDF4', color: '#10B981' }}
                    >
                      {user.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SettingsPanel>
        );

      case 'horarios':
        return (
          <SettingsPanel
            title="Horários de Atendimento"
            description="Configure os horários de funcionamento da clínica"
          >
            <div className="space-y-4">
              <div className="space-y-4">
                {[
                  { day: 'Segunda-feira', start: mondayStart, end: mondayEnd, setStart: setMondayStart, setEnd: setMondayEnd },
                  { day: 'Terça-feira', start: '08:00', end: '18:00' },
                  { day: 'Quarta-feira', start: '08:00', end: '18:00' },
                  { day: 'Quinta-feira', start: '08:00', end: '18:00' },
                  { day: 'Sexta-feira', start: '08:00', end: '18:00' },
                  { day: 'Sábado', start: '08:00', end: '13:00' },
                ].map((schedule, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg">
                    <div className="w-32">
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {schedule.day}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="time"
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        value={schedule.start}
                        onChange={(e) => schedule.setStart?.(e.target.value)}
                        style={{ color: '#4E4D4D' }}
                      />
                      <span className="text-sm" style={{ color: '#9D9D9D' }}>até</span>
                      <input
                        type="time"
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        value={schedule.end}
                        onChange={(e) => schedule.setEnd?.(e.target.value)}
                        style={{ color: '#4E4D4D' }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-end gap-3">
                  <ClinicButton variant="secondary">
                    Cancelar
                  </ClinicButton>
                  <ClinicButton
                    variant="primary"
                    icon={<Save size={18} />}
                    onClick={handleSaveHours}
                  >
                    Salvar Alterações
                  </ClinicButton>
                </div>
              </div>
            </div>
          </SettingsPanel>
        );

      case 'consultas':
        return (
          <SettingsPanel
            title="Tipos de Consulta"
            description="Configure os tipos de consulta disponíveis"
          >
            <div className="space-y-4">
              <div className="space-y-3">
                {[
                  { name: 'Primeira Consulta', duration: '60 min', price: 'R$ 400,00' },
                  { name: 'Retorno', duration: '30 min', price: 'R$ 250,00' },
                  { name: 'Consulta de Rotina', duration: '45 min', price: 'R$ 350,00' },
                  { name: 'Consulta Especializada', duration: '90 min', price: 'R$ 500,00' },
                ].map((consultation, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {consultation.name}
                      </p>
                      <div className="flex items-center gap-4 mt-1">
                        <p className="text-xs" style={{ color: '#9D9D9D' }}>
                          Duração: {consultation.duration}
                        </p>
                        <p className="text-xs" style={{ color: '#9D9D9D' }}>
                          Valor: {consultation.price}
                        </p>
                      </div>
                    </div>
                    <ClinicButton variant="outline" size="sm">
                      Editar
                    </ClinicButton>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <ClinicButton variant="primary">
                  + Adicionar Tipo de Consulta
                </ClinicButton>
              </div>
            </div>
          </SettingsPanel>
        );

      case 'integracoes':
        return (
          <SettingsPanel
            title="Integrações"
            description="Configure integrações com serviços externos"
          >
            <div className="space-y-4">
              <div className="space-y-3">
                {[
                  { name: 'WhatsApp Business API', status: 'Conectado', color: '#10B981' },
                  { name: 'Twilio SMS', status: 'Desconectado', color: '#9D9D9D' },
                  { name: 'SendGrid E-mail', status: 'Conectado', color: '#10B981' },
                  { name: 'Google Calendar', status: 'Desconectado', color: '#9D9D9D' },
                ].map((integration, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {integration.name}
                      </p>
                      <p className="text-xs mt-1" style={{ color: integration.color }}>
                        {integration.status}
                      </p>
                    </div>
                    <ClinicButton
                      variant={integration.status === 'Conectado' ? 'secondary' : 'primary'}
                      size="sm"
                    >
                      {integration.status === 'Conectado' ? 'Desconectar' : 'Conectar'}
                    </ClinicButton>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
                <p className="text-xs" style={{ color: '#E79824', lineHeight: '1.5' }}>
                  ⚠️ As integrações requerem configurações adicionais e podem ter custos associados.
                </p>
              </div>
            </div>
          </SettingsPanel>
        );

      default:
        return null;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
            Configurações do Sistema
          </h1>
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Configure as preferências e ajustes da clínica
          </p>
        </div>

        {/* Settings Layout */}
        <div className="grid grid-cols-4 gap-6">
          {/* Left Menu */}
          <div className="col-span-1">
            <SettingsMenu
              activeSection={activeSection}
              onSelectSection={setActiveSection}
            />
          </div>

          {/* Main Content */}
          <div className="col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </main>
  );
}
