import { useState } from 'react';
import { ClinicInput } from './ClinicInput';
import { ClinicButton } from './ClinicButton';
import { Save, CheckCircle, User, Calendar, FileText } from 'lucide-react';

interface ReportEditorProps {
  patientName: string;
  examType: string;
  date: string;
  onSaveDraft?: (data: ReportData) => void;
  onFinalize?: (data: ReportData) => void;
  onCancel?: () => void;
  initialData?: ReportData;
}

export interface ReportData {
  description: string;
  findings: string;
  conclusion: string;
}

export function ReportEditor({
  patientName,
  examType,
  date,
  onSaveDraft,
  onFinalize,
  onCancel,
  initialData,
}: ReportEditorProps) {
  const [description, setDescription] = useState(initialData?.description || '');
  const [findings, setFindings] = useState(initialData?.findings || '');
  const [conclusion, setConclusion] = useState(initialData?.conclusion || '');

  const handleSaveDraft = () => {
    onSaveDraft?.({ description, findings, conclusion });
  };

  const handleFinalize = () => {
    if (!description || !findings || !conclusion) {
      alert('Por favor, preencha todos os campos antes de finalizar o laudo');
      return;
    }
    onFinalize?.({ description, findings, conclusion });
  };

  return (
    <div className="space-y-6">
      {/* Patient Info Card */}
      <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#4E4D4D' }}>
          Informações do Paciente
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#EFF6FF' }}>
              <User size={20} style={{ color: '#3B82F6' }} />
            </div>
            <div>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>Paciente</p>
              <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>{patientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
              <FileText size={20} style={{ color: '#E79824' }} />
            </div>
            <div>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>Tipo de Exame</p>
              <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>{examType}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#F0FDF4' }}>
              <Calendar size={20} style={{ color: '#10B981' }} />
            </div>
            <div>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>Data</p>
              <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>{date}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Form */}
      <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: '#4E4D4D' }}>
          Dados do Laudo
        </h3>

        <div className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Descrição do Exame *
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={4}
              placeholder="Descreva o tipo de exame realizado, técnica utilizada, etc..."
              style={{ color: '#4E4D4D' }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Findings */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Achados Clínicos *
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={6}
              placeholder="Descreva os achados clínicos observados durante o exame..."
              style={{ color: '#4E4D4D' }}
              value={findings}
              onChange={(e) => setFindings(e.target.value)}
            />
          </div>

          {/* Conclusion */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Conclusão Médica *
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={4}
              placeholder="Conclusão diagnóstica baseada nos achados..."
              style={{ color: '#4E4D4D' }}
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3">
        <ClinicButton variant="secondary" onClick={onCancel}>
          Cancelar
        </ClinicButton>
        <ClinicButton
          variant="outline"
          icon={<Save size={18} />}
          onClick={handleSaveDraft}
        >
          Salvar Rascunho
        </ClinicButton>
        <ClinicButton
          variant="primary"
          icon={<CheckCircle size={18} />}
          onClick={handleFinalize}
        >
          Finalizar Laudo
        </ClinicButton>
      </div>
    </div>
  );
}
