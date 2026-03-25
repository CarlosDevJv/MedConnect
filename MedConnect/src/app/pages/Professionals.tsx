import { useEffect, useMemo, useState } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { medconnectApi, DoctorResponse } from '../services/medconnectApi';

interface Professional {
  id: string;
  nome: string;
  especialidade: string;
  celular: string;
  email: string;
  crm: string;
  pedidos: number;
}

function toUiDoctor(d: DoctorResponse): Professional {
  return {
    id: d.email,
    nome: d.fullName,
    especialidade: d.specialty ?? '—',
    celular: d.phone ?? '—',
    email: d.email,
    crm: d.crm ?? '—',
    pedidos: 0,
  };
}

export function Professionals() {
  const [selectedProfessionals, setSelectedProfessionals] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isNewProfessionalModalOpen, setIsNewProfessionalModalOpen] = useState(false);
  const [showActionsDropdown, setShowActionsDropdown] = useState(false);

  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [formNome, setFormNome] = useState('');
  const [formCrm, setFormCrm] = useState('');
  const [formEspecialidade, setFormEspecialidade] = useState('');
  const [formCelular, setFormCelular] = useState('');
  const [formEmail, setFormEmail] = useState('');

  useEffect(() => {
    let cancelled = false;
    medconnectApi.doctors
      .list()
      .then((list) => {
        if (cancelled) return;
        setProfessionals(list.map(toUiDoctor));
      })
      .catch(() => {
        // ignore
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProfessionals = useMemo(
    () =>
      professionals.filter(
        (prof) =>
          prof.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
          prof.especialidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
          prof.email.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [professionals, searchTerm]
  );

  const toggleSelectAll = () => {
    if (selectedProfessionals.length === filteredProfessionals.length) {
      setSelectedProfessionals([]);
    } else {
      setSelectedProfessionals(filteredProfessionals.map((p) => p.id));
    }
  };

  const toggleSelectProfessional = (id: string) => {
    setSelectedProfessionals((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSaveProfessional = () => {
    setSaveError(null);
    setIsSaving(true);
    medconnectApi.doctors
      .create({
        fullName: formNome,
        email: formEmail,
        phone: formCelular || undefined,
        crm: formCrm || undefined,
        specialty: formEspecialidade || undefined,
      })
      .then((created) => {
        setProfessionals((prev) => [toUiDoctor(created), ...prev]);
        setIsNewProfessionalModalOpen(false);
        setFormNome('');
        setFormCrm('');
        setFormEspecialidade('');
        setFormCelular('');
        setFormEmail('');
      })
      .catch((e: any) => {
        setSaveError(e?.message ? String(e.message) : 'Falha ao cadastrar profissional.');
      })
      .finally(() => setIsSaving(false));
  };

  return (
    <main className="flex-1 overflow-y-auto" style={{ backgroundColor: '#FCFCFC' }}>
      <div className="p-6 space-y-6">
        {/* Header Bar */}
        <div className="flex items-center justify-between">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span style={{ color: '#9D9D9D' }}>Início</span>
            <span style={{ color: '#9D9D9D' }}>/</span>
            <span style={{ color: '#4E4D4D' }}>Profissionais</span>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Digite o nome do profissional"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded text-sm w-72"
                style={{ color: '#4E4D4D' }}
              />
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: '#9D9D9D' }}
              />
            </div>

            {/* Filtrar Button */}
            <button
              className="px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              Filtrar
            </button>

            {/* Mais Filtros Button */}
            <button
              className="px-4 py-2 border border-gray-300 rounded text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <SlidersHorizontal size={16} />
              Mais filtros
            </button>

            {/* Ações Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowActionsDropdown(!showActionsDropdown)}
                className="px-4 py-2 border border-gray-300 rounded text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                Ações
                <ChevronDown size={16} />
              </button>
              {showActionsDropdown && (
                <div
                  className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10"
                  onMouseLeave={() => setShowActionsDropdown(false)}
                >
                  <button
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                    style={{ color: '#4E4D4D' }}
                  >
                    Exportar Selecionados
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                    style={{ color: '#4E4D4D' }}
                  >
                    Desativar Selecionados
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors border-t border-gray-200"
                    style={{ color: '#EF4444' }}
                  >
                    Excluir Selecionados
                  </button>
                </div>
              )}
            </div>

            {/* Novo Profissional Button */}
            <button
              onClick={() => setIsNewProfessionalModalOpen(true)}
              className="px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition-colors"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
            >
              <Plus size={18} />
              Novo Profissional
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200" style={{ backgroundColor: '#FCFCFC' }}>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={
                        filteredProfessionals.length > 0 &&
                        selectedProfessionals.length === filteredProfessionals.length
                      }
                      onChange={toggleSelectAll}
                      style={{ accentColor: '#E79824' }}
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Nome
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Especialidade
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Celular
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    CRM
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Pedidos
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProfessionals.map((professional) => (
                  <tr
                    key={professional.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedProfessionals.includes(professional.id)}
                        onChange={() => toggleSelectProfessional(professional.id)}
                        style={{ accentColor: '#E79824' }}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                        {professional.nome}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {professional.especialidade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {professional.celular}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {professional.email}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {professional.crm}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium" style={{ color: '#E79824' }}>
                        {professional.pedidos}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                          style={{ color: '#4E4D4D' }}
                          title="Visualizar"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                          style={{ color: '#4E4D4D' }}
                          title="Editar"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                          style={{ color: '#EF4444' }}
                          title="Excluir"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <span className="text-sm" style={{ color: '#9D9D9D' }}>
              Mostrando {filteredProfessionals.length} de {professionals.length} profissionais
            </span>
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                Anterior
              </button>
              <button
                className="px-3 py-1 rounded text-sm"
                style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
              >
                1
              </button>
              <button
                className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                2
              </button>
              <button
                className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
                style={{ color: '#4E4D4D' }}
              >
                Próximo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* New Professional Modal */}
      <ClinicModal
        isOpen={isNewProfessionalModalOpen}
        onClose={() => setIsNewProfessionalModalOpen(false)}
        title="Cadastrar Novo Profissional"
        size="lg"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => setIsNewProfessionalModalOpen(false)}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={handleSaveProfessional} isLoading={isSaving}>
              Salvar Profissional
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          {saveError && (
            <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-sm" style={{ color: '#B91C1C' }}>
              {saveError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <ClinicInput
              label="Nome Completo"
              placeholder="Digite o nome completo"
              value={formNome}
              onChange={(e) => setFormNome(e.target.value)}
            />
            <ClinicInput
              label="CRM"
              placeholder="Ex: CRM/SP 123456"
              value={formCrm}
              onChange={(e) => setFormCrm(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ClinicSelect
              label="Especialidade"
              value={formEspecialidade}
              onChange={(e) => setFormEspecialidade(e.target.value)}
              options={[
                { value: '', label: 'Selecione a especialidade...' },
                { value: 'clinica-geral', label: 'Clínica Geral' },
                { value: 'cardiologia', label: 'Cardiologia' },
                { value: 'dermatologia', label: 'Dermatologia' },
                { value: 'ortopedia', label: 'Ortopedia' },
                { value: 'pediatria', label: 'Pediatria' },
                { value: 'ginecologia', label: 'Ginecologia' },
                { value: 'oftalmologia', label: 'Oftalmologia' },
                { value: 'neurologia', label: 'Neurologia' },
              ]}
            />
            <ClinicInput
              label="Celular"
              placeholder="(11) 98765-4321"
              value={formCelular}
              onChange={(e) => setFormCelular(e.target.value)}
            />
          </div>
          <ClinicInput
            label="Email"
            placeholder="email@mediclinic.com.br"
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
          />
          <ClinicInput label="Endereço" placeholder="Endereço completo" />
          <div className="grid grid-cols-3 gap-4">
            <ClinicInput label="CEP" placeholder="00000-000" />
            <ClinicInput label="Cidade" placeholder="Cidade" />
            <ClinicInput label="UF" placeholder="SP" />
          </div>
        </div>
      </ClinicModal>
    </main>
  );
}
