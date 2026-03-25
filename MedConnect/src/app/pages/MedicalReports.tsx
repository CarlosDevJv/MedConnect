import { useState } from 'react';
import { Plus, FileText } from 'lucide-react';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { ReportsTable } from '../components/clinic/ReportsTable';
import { ReportEditor, ReportData } from '../components/clinic/ReportEditor';

interface MedicalReport {
  id: string;
  paciente: string;
  tipoExame: string;
  medicoResponsavel: string;
  dataLaudo: string;
  status: 'rascunho' | 'finalizado';
  data?: ReportData;
}

const mockReports: MedicalReport[] = [
  {
    id: '1',
    paciente: 'Maria Aparecida Santos',
    tipoExame: 'Raio-X de Tórax',
    medicoResponsavel: 'Dr. Carlos Rodrigues',
    dataLaudo: '13/03/2026',
    status: 'finalizado',
  },
  {
    id: '2',
    paciente: 'Carlos Eduardo Oliveira',
    tipoExame: 'Ecocardiograma',
    medicoResponsavel: 'Dra. Ana Paula Costa',
    dataLaudo: '12/03/2026',
    status: 'finalizado',
  },
  {
    id: '3',
    paciente: 'Fernanda Silva Rodrigues',
    tipoExame: 'Ultrassom Abdominal',
    medicoResponsavel: 'Dr. Pedro Henrique',
    dataLaudo: '11/03/2026',
    status: 'rascunho',
  },
  {
    id: '4',
    paciente: 'Roberto Alves Pereira',
    tipoExame: 'Ressonância Magnética',
    medicoResponsavel: 'Dra. Fernanda Lima',
    dataLaudo: '10/03/2026',
    status: 'finalizado',
  },
  {
    id: '5',
    paciente: 'Ana Clara Mendes',
    tipoExame: 'Tomografia Computadorizada',
    medicoResponsavel: 'Dr. João Silva',
    dataLaudo: '09/03/2026',
    status: 'rascunho',
  },
];

export function MedicalReports() {
  const [reports, setReports] = useState<MedicalReport[]>(mockReports);
  const [isNewReportModalOpen, setIsNewReportModalOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);

  // New report form
  const [newReportPatient, setNewReportPatient] = useState('');
  const [newReportExamType, setNewReportExamType] = useState('');

  const handleCreateReport = () => {
    if (!newReportPatient || !newReportExamType) {
      alert('Por favor, selecione o paciente e o tipo de exame');
      return;
    }

    const newReport: MedicalReport = {
      id: Date.now().toString(),
      paciente: newReportPatient,
      tipoExame: newReportExamType,
      medicoResponsavel: 'Dr. João Silva',
      dataLaudo: new Date().toLocaleDateString('pt-BR'),
      status: 'rascunho',
    };

    setSelectedReport(newReport);
    setIsNewReportModalOpen(false);
    setIsEditorOpen(true);
    setNewReportPatient('');
    setNewReportExamType('');
  };

  const handleView = (report: MedicalReport) => {
    setSelectedReport(report);
    setIsViewModalOpen(true);
  };

  const handleEdit = (report: MedicalReport) => {
    setSelectedReport(report);
    setIsEditorOpen(true);
  };

  const handleDownload = (report: MedicalReport) => {
    alert(`Baixando PDF do laudo: ${report.tipoExame} - ${report.paciente}`);
  };

  const handleSaveDraft = (data: ReportData) => {
    if (selectedReport) {
      const updatedReport = { ...selectedReport, data, status: 'rascunho' as const };
      const isNew = !reports.find(r => r.id === selectedReport.id);
      
      if (isNew) {
        setReports([updatedReport, ...reports]);
      } else {
        setReports(reports.map(r => r.id === selectedReport.id ? updatedReport : r));
      }
      
      setIsEditorOpen(false);
      setSelectedReport(null);
      alert('Rascunho salvo com sucesso!');
    }
  };

  const handleFinalize = (data: ReportData) => {
    if (selectedReport) {
      const updatedReport = { ...selectedReport, data, status: 'finalizado' as const };
      const isNew = !reports.find(r => r.id === selectedReport.id);
      
      if (isNew) {
        setReports([updatedReport, ...reports]);
      } else {
        setReports(reports.map(r => r.id === selectedReport.id ? updatedReport : r));
      }
      
      setIsEditorOpen(false);
      setSelectedReport(null);
      alert('Laudo finalizado com sucesso!');
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
              Laudos Médicos
            </h1>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              Gerenciamento de laudos e relatórios médicos
            </p>
          </div>
          <ClinicButton
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={() => setIsNewReportModalOpen(true)}
          >
            Novo Laudo
          </ClinicButton>
        </div>

        {/* Reports Table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
              Todos os Laudos
            </h2>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              {reports.length} laudo(s) cadastrado(s)
            </p>
          </div>
          <ReportsTable
            reports={reports}
            onView={handleView}
            onEdit={handleEdit}
            onDownload={handleDownload}
          />
        </div>
      </div>

      {/* New Report Modal */}
      <ClinicModal
        isOpen={isNewReportModalOpen}
        onClose={() => {
          setIsNewReportModalOpen(false);
          setNewReportPatient('');
          setNewReportExamType('');
        }}
        title="Criar Novo Laudo"
        size="md"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsNewReportModalOpen(false);
                setNewReportPatient('');
                setNewReportExamType('');
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={handleCreateReport}>
              Continuar
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#EFF6FF' }}>
            <p className="text-xs" style={{ color: '#3B82F6', lineHeight: '1.5' }}>
              ℹ️ Selecione o paciente e o tipo de exame para criar um novo laudo médico.
            </p>
          </div>

          <ClinicSelect
            label="Selecionar Paciente *"
            options={[
              { value: '', label: 'Selecione um paciente...' },
              { value: 'Maria Aparecida Santos', label: 'Maria Aparecida Santos' },
              { value: 'Carlos Eduardo Oliveira', label: 'Carlos Eduardo Oliveira' },
              { value: 'Fernanda Silva Rodrigues', label: 'Fernanda Silva Rodrigues' },
              { value: 'Roberto Alves Pereira', label: 'Roberto Alves Pereira' },
            ]}
            value={newReportPatient}
            onChange={(e) => setNewReportPatient(e.target.value)}
          />

          <ClinicSelect
            label="Tipo de Exame *"
            options={[
              { value: '', label: 'Selecione o tipo de exame...' },
              { value: 'Raio-X de Tórax', label: 'Raio-X de Tórax' },
              { value: 'Ecocardiograma', label: 'Ecocardiograma' },
              { value: 'Ultrassom Abdominal', label: 'Ultrassom Abdominal' },
              { value: 'Ressonância Magnética', label: 'Ressonância Magnética' },
              { value: 'Tomografia Computadorizada', label: 'Tomografia Computadorizada' },
              { value: 'Eletrocardiograma', label: 'Eletrocardiograma' },
            ]}
            value={newReportExamType}
            onChange={(e) => setNewReportExamType(e.target.value)}
          />
        </div>
      </ClinicModal>

      {/* Report Editor Modal */}
      <ClinicModal
        isOpen={isEditorOpen}
        onClose={() => {
          setIsEditorOpen(false);
          setSelectedReport(null);
        }}
        title={selectedReport?.status === 'rascunho' ? 'Editar Laudo' : 'Novo Laudo'}
        size="xl"
      >
        {selectedReport && (
          <ReportEditor
            patientName={selectedReport.paciente}
            examType={selectedReport.tipoExame}
            date={selectedReport.dataLaudo}
            initialData={selectedReport.data}
            onSaveDraft={handleSaveDraft}
            onFinalize={handleFinalize}
            onCancel={() => {
              setIsEditorOpen(false);
              setSelectedReport(null);
            }}
          />
        )}
      </ClinicModal>

      {/* View Report Modal */}
      <ClinicModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedReport(null);
        }}
        title="Visualizar Laudo"
        size="lg"
      >
        {selectedReport && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Paciente
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedReport.paciente}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Tipo de Exame
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedReport.tipoExame}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Médico Responsável
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedReport.medicoResponsavel}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Data do Laudo
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedReport.dataLaudo}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg" style={{ backgroundColor: '#F0FDF4' }}>
              <div className="flex items-center gap-2 mb-2">
                <FileText size={16} style={{ color: '#10B981' }} />
                <p className="text-xs font-medium" style={{ color: '#10B981' }}>
                  Status: {selectedReport.status === 'finalizado' ? 'Finalizado' : 'Rascunho'}
                </p>
              </div>
            </div>

            {selectedReport.data && (
              <>
                <div>
                  <p className="text-xs font-medium mb-2" style={{ color: '#9D9D9D' }}>
                    Descrição do Exame
                  </p>
                  <p className="text-sm p-3 rounded-lg" style={{ color: '#4E4D4D', backgroundColor: '#FCFCFC', lineHeight: '1.6' }}>
                    {selectedReport.data.description || 'Não preenchido'}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium mb-2" style={{ color: '#9D9D9D' }}>
                    Achados Clínicos
                  </p>
                  <p className="text-sm p-3 rounded-lg" style={{ color: '#4E4D4D', backgroundColor: '#FCFCFC', lineHeight: '1.6' }}>
                    {selectedReport.data.findings || 'Não preenchido'}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium mb-2" style={{ color: '#9D9D9D' }}>
                    Conclusão Médica
                  </p>
                  <p className="text-sm p-3 rounded-lg" style={{ color: '#4E4D4D', backgroundColor: '#FCFCFC', lineHeight: '1.6' }}>
                    {selectedReport.data.conclusion || 'Não preenchido'}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </ClinicModal>
    </main>
  );
}
