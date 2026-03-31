import { useEffect, useMemo, useState } from 'react';
import { PatientSummaryCard } from '../components/clinic/PatientSummaryCard';
import { MedicalTimeline } from '../components/clinic/MedicalTimeline';
import { QuickInfoPanel } from '../components/clinic/QuickInfoPanel';
import { RecordTabs } from '../components/clinic/RecordTabs';
import { AIAssistant } from '../components/clinic/AIAssistant';
import { DocumentsSection } from '../components/clinic/DocumentsSection';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { useAuth } from '../auth/AuthContext';
import { getPatientProfile } from '../profile/patientProfile';
import { medconnectApi } from '../services/medconnectApi';

function calculateAgeFromIso(birthDateIso?: string): number {
  if (!birthDateIso) return 0;
  const [y, m, d] = birthDateIso.split('-').map((n) => Number(n));
  if (!y || !m || !d) return 0;
  const today = new Date();
  let age = today.getFullYear() - y;
  const hasHadBirthdayThisYear =
    today.getMonth() + 1 > m || (today.getMonth() + 1 === m && today.getDate() >= d);
  if (!hasHadBirthdayThisYear) age -= 1;
  return Math.max(0, age);
}

function formatBirthDatePtBrFromIso(iso?: string): string {
  if (!iso) return '—';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

// Mock medical history
const medicalHistory = [
  {
    id: '1',
    data: '10/03/2026',
    medico: 'Dr. João Silva',
    especialidade: 'Clínica Geral',
    tipo: 'Consulta de Retorno',
    resumo: 'Paciente retorna para acompanhamento de quadro hipertensivo. Pressão arterial controlada (120/80 mmHg). Mantida terapia medicamentosa atual. Orientado sobre importância da dieta hipossódica e atividade física regular.',
    status: 'confirmado' as const,
  },
  {
    id: '2',
    data: '15/02/2026',
    medico: 'Dra. Ana Paula Costa',
    especialidade: 'Cardiologia',
    tipo: 'Avaliação Cardiológica',
    resumo: 'Paciente com queixa de palpitações ocasionais. Realizado ECG que demonstrou ritmo sinusal normal. Ecocardiograma sem alterações estruturais. Solicitado Holter 24h para melhor avaliação do quadro.',
    status: 'confirmado' as const,
  },
  {
    id: '3',
    data: '20/01/2026',
    medico: 'Dr. João Silva',
    especialidade: 'Clínica Geral',
    tipo: 'Primeira Consulta',
    resumo: 'Paciente com histórico de hipertensão arterial há 5 anos. Nega diabetes, dislipidemia ou outras comorbidades. Exame físico: PA 140/90 mmHg, IMC 27. Iniciado tratamento com Losartana 50mg. Solicitados exames laboratoriais de rotina.',
    status: 'confirmado' as const,
  },
  {
    id: '4',
    data: '10/12/2025',
    medico: 'Dr. Pedro Henrique Souza',
    especialidade: 'Ortopedia',
    tipo: 'Consulta Especializada',
    resumo: 'Paciente com dor lombar crônica. Realizado exame físico ortopédico. Raio-X de coluna lombar sem alterações significativas. Prescrita fisioterapia e analgésicos sob demanda. Orientações posturais.',
    status: 'confirmado' as const,
  },
];

// Mock quick info data
const quickInfo = {
  lastConsultation: '10/03/2026 - Dr. João Silva',
  allergies: ['Dipirona', 'Penicilina'],
  medications: [
    'Losartana 50mg - 1 comprimido pela manhã',
    'Ácido Acetilsalicílico 100mg - 1 comprimido à noite',
    'Sinvastatina 20mg - 1 comprimido à noite',
  ],
  clinicalNotes: [
    'Paciente hipertensa em acompanhamento regular. Boa aderência ao tratamento.',
    'Histórico familiar positivo para doenças cardiovasculares (pai com IAM aos 60 anos).',
    'Pratica atividade física 3x por semana (caminhada).',
  ],
};

// Mock records for tabs
const evolutionRecords = [
  {
    id: 'e1',
    titulo: 'Evolução - Consulta de Retorno',
    data: '10/03/2026',
    medico: 'Dr. João Silva',
    tipo: 'Clínica Geral',
  },
  {
    id: 'e2',
    titulo: 'Evolução - Avaliação Cardiológica',
    data: '15/02/2026',
    medico: 'Dra. Ana Paula Costa',
    tipo: 'Cardiologia',
  },
  {
    id: 'e3',
    titulo: 'Evolução - Primeira Consulta',
    data: '20/01/2026',
    medico: 'Dr. João Silva',
    tipo: 'Clínica Geral',
  },
];

const examRecords = [
  {
    id: 'ex1',
    titulo: 'Hemograma Completo',
    data: '05/03/2026',
    medico: 'Dr. João Silva',
    tipo: 'Exame Laboratorial',
  },
  {
    id: 'ex2',
    titulo: 'Ecocardiograma Transtorácico',
    data: '15/02/2026',
    medico: 'Dra. Ana Paula Costa',
    tipo: 'Exame de Imagem',
  },
  {
    id: 'ex3',
    titulo: 'Raio-X de Tórax PA e Perfil',
    data: '22/01/2026',
    medico: 'Dr. João Silva',
    tipo: 'Exame de Imagem',
  },
];

const reportRecords = [
  {
    id: 'l1',
    titulo: 'Laudo - Ecocardiograma',
    data: '16/02/2026',
    medico: 'Dr. Carlos Rodrigues',
    tipo: 'Cardiologia',
  },
  {
    id: 'l2',
    titulo: 'Laudo - Raio-X de Tórax',
    data: '23/01/2026',
    medico: 'Dra. Fernanda Lima',
    tipo: 'Radiologia',
  },
];

const prescriptionRecords = [
  {
    id: 'r1',
    titulo: 'Receituário - Medicação Contínua',
    data: '10/03/2026',
    medico: 'Dr. João Silva',
  },
  {
    id: 'r2',
    titulo: 'Receituário - Cardiologia',
    data: '15/02/2026',
    medico: 'Dra. Ana Paula Costa',
  },
];

export function MedicalRecord() {
  const { user } = useAuth();
  const [isNewEvolutionModalOpen, setIsNewEvolutionModalOpen] = useState(false);
  const [isAddAllergyModalOpen, setIsAddAllergyModalOpen] = useState(false);
  const [isAddMedicationModalOpen, setIsAddMedicationModalOpen] = useState(false);
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);
  const [isRecordDetailModalOpen, setIsRecordDetailModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [patientServer, setPatientServer] = useState<{ phone?: string; birthDate?: string } | null>(
    null
  );

  useEffect(() => {
    if (!user || user.userType !== 'PACIENTE') return;
    let cancelled = false;
    medconnectApi.patients
      .list()
      .then((list) => {
        if (cancelled) return;
        const match = list.find((p) => p.email.toLowerCase() === user.email.toLowerCase());
        if (match) setPatientServer({ phone: match.phone, birthDate: match.birthDate });
      })
      .catch(() => {
        // ignore (fallback local)
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const isClinicalStaff = user?.userType === 'MEDICO' || user?.userType === 'GESTOR';

  const patientData = useMemo(() => {
    if (user && isClinicalStaff) {
      return {
        nome: 'Paciente (selecione na lista de pedidos)',
        cpf: '—',
        dataNascimento: '—',
        idade: 0,
        telefone: '—',
        convenio: '—',
        numeroCarteira: undefined,
        endereco: undefined,
      };
    }

    const profile = user ? getPatientProfile(user.email) : null;
    const birthDateIso = patientServer?.birthDate || profile?.dataNascimento || undefined;
    const phone = patientServer?.phone || profile?.telefone || '—';

    return {
      nome: user?.fullName ?? '—',
      cpf: profile?.cpf ?? '—',
      dataNascimento: formatBirthDatePtBrFromIso(birthDateIso),
      idade: calculateAgeFromIso(birthDateIso),
      telefone: phone,
      convenio: profile?.convenio ? profile.convenio : '—',
      numeroCarteira: undefined,
      endereco: profile?.endereco ? profile.endereco : undefined,
    };
  }, [user, patientServer, isClinicalStaff]);

  const handleOpenRecord = (record: any) => {
    setSelectedRecord(record);
    setIsRecordDetailModalOpen(true);
  };

  const handleViewTabRecord = (record: any, type: string) => {
    console.log('View record:', record, 'Type:', type);
    setSelectedRecord({ ...record, tabType: type });
    setIsRecordDetailModalOpen(true);
  };

  const handleSaveEvolution = () => {
    setTimeout(() => {
      setIsNewEvolutionModalOpen(false);
    }, 1000);
  };

  const handleSaveAISuggestion = (suggestion: any) => {
    console.log('Saving AI suggestion to medical record:', suggestion);
    // In a real app, this would save the suggestion to the patient's record
    alert('Sugestão salva no prontuário com sucesso!');
  };

  const handleEditAISuggestion = (suggestion: any) => {
    console.log('Opening edit modal for suggestion:', suggestion);
    // In a real app, this would open an edit modal pre-filled with the suggestion
    setIsNewEvolutionModalOpen(true);
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
            Prontuário do Paciente
          </h1>
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Histórico médico completo e registros de atendimento
          </p>
          {isClinicalStaff && (
            <div
              className="mt-3 p-3 rounded-lg text-sm border border-amber-200"
              style={{ backgroundColor: '#FEF3E7', color: '#92400E' }}
            >
              Visão clínica: conecte este prontuário à seleção de paciente em <strong>Pedidos</strong> (próxima
              evolução). Profissional logado: {user?.fullName} ({user?.email}).
            </div>
          )}
        </div>

        {/* Patient Summary Card */}
        <PatientSummaryCard
          patient={patientData}
          onNewEvolution={() => setIsNewEvolutionModalOpen(true)}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Left: Medical Timeline (2 columns) */}
          <div className="col-span-2 space-y-6">
            {/* Timeline Section */}
            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#4E4D4D' }}>
                Histórico de Atendimentos
              </h3>
              <MedicalTimeline records={medicalHistory} onOpenRecord={handleOpenRecord} />
            </section>

            {/* AI Assistant Section */}
            <section>
              <AIAssistant
                patientName={patientData.nome}
                onSaveSuggestion={handleSaveAISuggestion}
                onEditSuggestion={handleEditAISuggestion}
              />
            </section>

            {/* Tabs Section */}
            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#4E4D4D' }}>
                Documentos e Registros
              </h3>
              <RecordTabs
                evolutions={evolutionRecords}
                exams={examRecords}
                reports={reportRecords}
                prescriptions={prescriptionRecords}
                onViewRecord={handleViewTabRecord}
              />
            </section>

            {/* Documents Section */}
            <section>
              <DocumentsSection patientName={patientData.nome} />
            </section>
          </div>

          {/* Right: Quick Info Panel */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: '#4E4D4D' }}>
              Informações Rápidas
            </h3>
            <QuickInfoPanel
              lastConsultation={quickInfo.lastConsultation}
              allergies={quickInfo.allergies}
              medications={quickInfo.medications}
              clinicalNotes={quickInfo.clinicalNotes}
              onAddAllergy={() => setIsAddAllergyModalOpen(true)}
              onAddMedication={() => setIsAddMedicationModalOpen(true)}
              onAddNote={() => setIsAddNoteModalOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* New Evolution Modal */}
      <ClinicModal
        isOpen={isNewEvolutionModalOpen}
        onClose={() => setIsNewEvolutionModalOpen(false)}
        title="Nova Evolução Médica"
        size="lg"
        footer={
          <>
            <ClinicButton variant="secondary" onClick={() => setIsNewEvolutionModalOpen(false)}>
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={handleSaveEvolution}>
              Salvar Evolução
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
            <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
              Paciente
            </p>
            <p className="text-sm font-semibold" style={{ color: '#E79824' }}>
              {patientData.nome}
            </p>
          </div>

          <ClinicSelect
            label="Tipo de Atendimento"
            options={[
              { value: '', label: 'Selecione...' },
              { value: 'consulta', label: 'Consulta de Rotina' },
              { value: 'retorno', label: 'Retorno' },
              { value: 'urgencia', label: 'Urgência' },
              { value: 'procedimento', label: 'Procedimento' },
            ]}
          />

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Queixa Principal
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={2}
              placeholder="Descreva a queixa principal do paciente..."
              style={{ color: '#4E4D4D' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              História da Doença Atual (HDA)
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Descreva a história da doença atual..."
              style={{ color: '#4E4D4D' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Exame Físico
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Descreva os achados do exame físico..."
              style={{ color: '#4E4D4D' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Hipótese Diagnóstica
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={2}
              placeholder="Descreva as hipóteses diagnósticas..."
              style={{ color: '#4E4D4D' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Conduta e Tratamento
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Descreva a conduta e tratamento propostos..."
              style={{ color: '#4E4D4D' }}
            />
          </div>
        </div>
      </ClinicModal>

      {/* Add Allergy Modal */}
      <ClinicModal
        isOpen={isAddAllergyModalOpen}
        onClose={() => setIsAddAllergyModalOpen(false)}
        title="Adicionar Alergia"
        size="md"
        footer={
          <>
            <ClinicButton variant="secondary" onClick={() => setIsAddAllergyModalOpen(false)}>
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={() => setIsAddAllergyModalOpen(false)}>
              Adicionar
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <ClinicInput
            label="Nome da Substância"
            placeholder="Ex: Dipirona, Penicilina, Látex"
          />
          <ClinicSelect
            label="Gravidade da Reação"
            options={[
              { value: '', label: 'Selecione...' },
              { value: 'leve', label: 'Leve' },
              { value: 'moderada', label: 'Moderada' },
              { value: 'grave', label: 'Grave' },
            ]}
          />
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Descrição da Reação
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Descreva os sintomas apresentados..."
              style={{ color: '#4E4D4D' }}
            />
          </div>
        </div>
      </ClinicModal>

      {/* Add Medication Modal */}
      <ClinicModal
        isOpen={isAddMedicationModalOpen}
        onClose={() => setIsAddMedicationModalOpen(false)}
        title="Adicionar Medicamento em Uso"
        size="md"
        footer={
          <>
            <ClinicButton variant="secondary" onClick={() => setIsAddMedicationModalOpen(false)}>
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={() => setIsAddMedicationModalOpen(false)}>
              Adicionar
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <ClinicInput label="Nome do Medicamento" placeholder="Ex: Losartana 50mg" />
          <div className="grid grid-cols-2 gap-4">
            <ClinicInput label="Dosagem" placeholder="Ex: 50mg" />
            <ClinicInput label="Frequência" placeholder="Ex: 1x ao dia" />
          </div>
          <ClinicInput label="Horário de Administração" placeholder="Ex: Pela manhã em jejum" />
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Observações
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={2}
              placeholder="Orientações adicionais..."
              style={{ color: '#4E4D4D' }}
            />
          </div>
        </div>
      </ClinicModal>

      {/* Add Clinical Note Modal */}
      <ClinicModal
        isOpen={isAddNoteModalOpen}
        onClose={() => setIsAddNoteModalOpen(false)}
        title="Adicionar Observação Clínica"
        size="md"
        footer={
          <>
            <ClinicButton variant="secondary" onClick={() => setIsAddNoteModalOpen(false)}>
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={() => setIsAddNoteModalOpen(false)}>
              Salvar
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Observação
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={4}
              placeholder="Digite a observação clínica relevante..."
              style={{ color: '#4E4D4D' }}
            />
          </div>
        </div>
      </ClinicModal>

      {/* Record Detail Modal */}
      <ClinicModal
        isOpen={isRecordDetailModalOpen}
        onClose={() => {
          setIsRecordDetailModalOpen(false);
          setSelectedRecord(null);
        }}
        title="Detalhes do Registro"
        size="lg"
      >
        {selectedRecord && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FCFCFC' }}>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#4E4D4D' }}>
                {selectedRecord.titulo || selectedRecord.tipo}
              </h3>
              <div className="flex items-center gap-3 text-sm" style={{ color: '#9D9D9D' }}>
                <span>{selectedRecord.data}</span>
                <span>•</span>
                <span>{selectedRecord.medico}</span>
                {selectedRecord.especialidade && (
                  <>
                    <span>•</span>
                    <span>{selectedRecord.especialidade}</span>
                  </>
                )}
              </div>
            </div>
            {selectedRecord.resumo && (
              <div>
                <h4 className="text-sm font-semibold mb-2" style={{ color: '#4E4D4D' }}>
                  Resumo do Atendimento
                </h4>
                <p className="text-sm" style={{ color: '#4E4D4D', lineHeight: '1.6' }}>
                  {selectedRecord.resumo}
                </p>
              </div>
            )}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                Este é um registro médico confidencial. Acesso permitido apenas a profissionais autorizados.
              </p>
            </div>
          </div>
        )}
      </ClinicModal>
    </main>
  );
}