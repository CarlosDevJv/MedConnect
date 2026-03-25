import { Calendar, AlertTriangle, Pill, FileText, Plus } from 'lucide-react';

interface QuickInfoPanelProps {
  lastConsultation?: string;
  allergies: string[];
  medications: string[];
  clinicalNotes: string[];
  onAddAllergy?: () => void;
  onAddMedication?: () => void;
  onAddNote?: () => void;
}

export function QuickInfoPanel({
  lastConsultation,
  allergies,
  medications,
  clinicalNotes,
  onAddAllergy,
  onAddMedication,
  onAddNote,
}: QuickInfoPanelProps) {
  return (
    <div className="space-y-4">
      {/* Last Consultation */}
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={18} style={{ color: '#E79824' }} />
          <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
            Última Consulta
          </h3>
        </div>
        <p className="text-sm" style={{ color: '#4E4D4D' }}>
          {lastConsultation || 'Nenhuma consulta registrada'}
        </p>
      </div>

      {/* Allergies */}
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle size={18} style={{ color: '#EF4444' }} />
            <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
              Alergias
            </h3>
          </div>
          <button
            onClick={onAddAllergy}
            className="p-1 hover:bg-gray-50 rounded transition-colors"
          >
            <Plus size={16} style={{ color: '#9D9D9D' }} />
          </button>
        </div>
        <div className="space-y-2">
          {allergies.length > 0 ? (
            allergies.map((allergy, index) => (
              <div
                key={index}
                className="px-3 py-2 rounded text-xs font-medium"
                style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
              >
                {allergy}
              </div>
            ))
          ) : (
            <p className="text-xs" style={{ color: '#9D9D9D' }}>
              Nenhuma alergia registrada
            </p>
          )}
        </div>
      </div>

      {/* Medications in Use */}
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Pill size={18} style={{ color: '#E79824' }} />
            <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
              Medicamentos em Uso
            </h3>
          </div>
          <button
            onClick={onAddMedication}
            className="p-1 hover:bg-gray-50 rounded transition-colors"
          >
            <Plus size={16} style={{ color: '#9D9D9D' }} />
          </button>
        </div>
        <div className="space-y-2">
          {medications.length > 0 ? (
            medications.map((medication, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: '#E79824' }} />
                <p className="text-xs flex-1" style={{ color: '#4E4D4D' }}>
                  {medication}
                </p>
              </div>
            ))
          ) : (
            <p className="text-xs" style={{ color: '#9D9D9D' }}>
              Nenhum medicamento registrado
            </p>
          )}
        </div>
      </div>

      {/* Clinical Notes */}
      <div className="bg-white p-4 rounded-lg border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText size={18} style={{ color: '#E79824' }} />
            <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
              Observações Clínicas
            </h3>
          </div>
          <button
            onClick={onAddNote}
            className="p-1 hover:bg-gray-50 rounded transition-colors"
          >
            <Plus size={16} style={{ color: '#9D9D9D' }} />
          </button>
        </div>
        <div className="space-y-2">
          {clinicalNotes.length > 0 ? (
            clinicalNotes.map((note, index) => (
              <div
                key={index}
                className="p-3 rounded-lg text-xs"
                style={{ backgroundColor: '#FCFCFC', color: '#4E4D4D', lineHeight: '1.5' }}
              >
                {note}
              </div>
            ))
          ) : (
            <p className="text-xs" style={{ color: '#9D9D9D' }}>
              Nenhuma observação registrada
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
