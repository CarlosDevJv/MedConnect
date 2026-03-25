import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Plus, Download, Filter, ArrowUpDown } from 'lucide-react';
import { SearchBar } from '../components/clinic/SearchBar';
import { FilterTabs } from '../components/clinic/FilterTabs';
import { PatientsTable } from '../components/clinic/PatientsTable';
import { PatientFormModal } from '../components/clinic/PatientFormModal';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { ClinicDatePicker } from '../components/clinic/ClinicDatePicker';
import { medconnectApi, PatientResponse } from '../services/medconnectApi';

function formatBirthDate(iso?: string) {
  if (!iso) return '—';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function toUiPatient(p: PatientResponse) {
  return {
    id: p.email,
    nome: p.fullName,
    genero: '—',
    cpf: '—',
    telefone: p.phone ?? '—',
    dataNascimento: formatBirthDate(p.birthDate),
    pedido: '—',
    ultimoPedido: '—',
    status: 'ativo' as const,
    convenio: '—',
    email: p.email,
  };
}

export function Patients() {
  const [activeFilter, setActiveFilter] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const [isEditPatientModalOpen, setIsEditPatientModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    let cancelled = false;
    medconnectApi.patients
      .list()
      .then((list) => {
        if (cancelled) return;
        setPatients(list.map(toUiPatient));
      })
      .catch(() => {
        // mantém vazio; o cadastro ainda funciona via modal
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filterTabs = [
    { id: 'todos', label: 'Todos', count: patients.length },
    { id: 'novos', label: 'Novos Pedidos', count: 3 },
    { id: 'hoje', label: 'Com Consulta Hoje', count: 4 },
    { id: 'convenio', label: 'Convênio', count: 8 },
    { id: 'particular', label: 'Particular', count: 4 },
  ];

  // Filter patients based on active filter and search query
  const filteredPatients = useMemo(() => patients.filter((patient) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        patient.nome.toLowerCase().includes(query) ||
        patient.cpf.includes(query) ||
        patient.telefone.includes(query);
      if (!matchesSearch) return false;
    }

    // Tab filter
    switch (activeFilter) {
      case 'novos':
        // In a real app, this would check registration date
        return patient.id >= 'PAC-2845';
      case 'hoje':
        return patient.status === 'agendado';
      case 'convenio':
        return patient.convenio !== 'Particular';
      case 'particular':
        return patient.convenio === 'Particular';
      default:
        return true;
    }
  }), [patients, activeFilter, searchQuery]);

  const handleViewRecord = (patient: any) => {
    console.log('View record for:', patient);
    // Navigate to patient record page
  };

  const handleScheduleAppointment = (patient: any) => {
    setSelectedPatient(patient);
    setIsScheduleModalOpen(true);
  };

  const handleEditPatient = (patient: any) => {
    setSelectedPatient(patient);
    setIsEditPatientModalOpen(true);
  };

  const handleSaveAppointment = () => {
    setTimeout(() => {
      setIsScheduleModalOpen(false);
      setSelectedPatient(null);
    }, 1000);
  };

  return (
    <main className="flex-1 overflow-y-auto" style={{ backgroundColor: '#FCFCFC' }}>
      <div className="p-6 space-y-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm" style={{ color: '#9D9D9D' }}>
          <Link to="/" className="hover:underline">Início</Link>
          <span>/</span>
          <span style={{ color: '#4E4D4D' }}>Pacientes</span>
        </div>

        {/* Top Bar with Filters and Actions */}
        <div className="bg-white rounded-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Começar com Dropdown */}
            <select 
              className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] min-w-[180px]"
              style={{ color: '#4E4D4D' }}
            >
              <option>Começar com</option>
              <option>Todos os pacientes</option>
              <option>Ativos</option>
              <option>Inativos</option>
            </select>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Digite o nome"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] flex-1 min-w-[200px]"
              style={{ color: '#4E4D4D' }}
            />

            {/* Filtrar Button */}
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm" style={{ color: '#4E4D4D' }}>Filtrar</span>
            </button>

            {/* Mais Filtros Button */}
            <button 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
            >
              <Plus size={16} />
              <span className="text-sm">Mais filtros</span>
            </button>

            {/* Ações Dropdown */}
            <select 
              className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824]"
              style={{ color: '#4E4D4D' }}
            >
              <option>Ações</option>
              <option>Exportar selecionados</option>
              <option>Enviar mensagem</option>
              <option>Excluir selecionados</option>
            </select>

            {/* Novo Paciente Button */}
            <button 
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity ml-auto"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
              onClick={() => setIsNewPatientModalOpen(true)}
            >
              <Plus size={16} />
              <span className="text-sm">Novo Paciente</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead style={{ backgroundColor: '#FCFCFC' }}>
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                  </div>
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <button className="flex items-center gap-1 hover:text-[#E79824]">
                    Nome
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <button className="flex items-center gap-1 hover:text-[#E79824]">
                    Gênero
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <button className="flex items-center gap-1 hover:text-[#E79824]">
                    Data de Nascimento
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <button className="flex items-center gap-1 hover:text-[#E79824]">
                    Pedido
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  <button className="flex items-center gap-1 hover:text-[#E79824]">
                    Data do último Pedido
                    <ArrowUpDown size={14} />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <p className="text-sm" style={{ color: '#9D9D9D' }}>
                      Nenhum paciente encontrado
                    </p>
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient, index) => (
                  <tr 
                    key={patient.id}
                    className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => handleViewRecord(patient)}
                  >
                    <td className="px-4 py-3">
                      <input 
                        type="checkbox" 
                        className="rounded" 
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {patient.nome}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm" style={{ color: '#4E4D4D' }}>
                        {patient.genero}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm" style={{ color: '#4E4D4D' }}>
                        {patient.dataNascimento}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium" style={{ color: '#E79824' }}>
                        {patient.pedido}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm" style={{ color: '#4E4D4D' }}>
                        {patient.ultimoPedido}
                      </p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Mostrando {filteredPatients.length} de {patients.length} pacientes
          </p>
          <div className="flex gap-2">
            <button 
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              style={{ color: '#4E4D4D' }}
              disabled
            >
              Anterior
            </button>
            <button 
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
            >
              1
            </button>
            <button 
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              style={{ color: '#4E4D4D' }}
              disabled
            >
              Próxima
            </button>
          </div>
        </div>
      </div>

      {/* New Patient Modal */}
      <PatientFormModal
        isOpen={isNewPatientModalOpen}
        onClose={() => setIsNewPatientModalOpen(false)}
        mode="create"
        onCreated={(created) => {
          setPatients((prev) => [toUiPatient(created), ...prev]);
        }}
      />

      {/* Edit Patient Modal */}
      <PatientFormModal
        isOpen={isEditPatientModalOpen}
        onClose={() => {
          setIsEditPatientModalOpen(false);
          setSelectedPatient(null);
        }}
        mode="edit"
        patientData={selectedPatient ? {
          nome: selectedPatient.nome,
          cpf: selectedPatient.cpf,
          telefone: selectedPatient.telefone,
          convenio: selectedPatient.convenio,
        } : undefined}
      />

      {/* Schedule Appointment Modal */}
      <ClinicModal
        isOpen={isScheduleModalOpen}
        onClose={() => {
          setIsScheduleModalOpen(false);
          setSelectedPatient(null);
        }}
        title="Agendar Consulta"
        size="lg"
        footer={
          <>
            <ClinicButton 
              variant="secondary" 
              onClick={() => {
                setIsScheduleModalOpen(false);
                setSelectedPatient(null);
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton 
              variant="primary" 
              onClick={handleSaveAppointment}
            >
              Confirmar Agendamento
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          {/* Patient Info Display */}
          {selectedPatient && (
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                Paciente Selecionado
              </p>
              <p className="text-sm font-semibold" style={{ color: '#E79824' }}>
                {selectedPatient.nome}
              </p>
              <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
                CPF: {selectedPatient.cpf} • {selectedPatient.convenio}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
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
          <div className="grid grid-cols-2 gap-4">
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