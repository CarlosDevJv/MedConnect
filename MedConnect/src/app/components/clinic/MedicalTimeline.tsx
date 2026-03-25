import { Calendar, User, FileText, ChevronRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface MedicalRecord {
  id: string;
  data: string;
  medico: string;
  especialidade: string;
  tipo: string;
  resumo: string;
  status?: 'confirmado' | 'pendente' | 'cancelado';
}

interface MedicalTimelineProps {
  records: MedicalRecord[];
  onOpenRecord?: (record: MedicalRecord) => void;
}

export function MedicalTimeline({ records, onOpenRecord }: MedicalTimelineProps) {
  return (
    <div className="space-y-4">
      {records.map((record, index) => (
        <div key={record.id} className="flex gap-4">
          {/* Timeline Indicator */}
          <div className="flex flex-col items-center">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: '#FEF3E7' }}
            >
              <Calendar size={18} style={{ color: '#E79824' }} />
            </div>
            {index < records.length - 1 && (
              <div className="w-0.5 flex-1 mt-2" style={{ backgroundColor: '#E5E5E5', minHeight: '40px' }} />
            )}
          </div>

          {/* Record Card */}
          <div className="flex-1 pb-6">
            <div className="bg-white p-5 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                      {record.tipo}
                    </h4>
                    {record.status && <StatusBadge status={record.status} />}
                  </div>
                  <div className="flex items-center gap-3 text-xs" style={{ color: '#9D9D9D' }}>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {record.data}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User size={12} />
                      {record.medico}
                    </span>
                    <span>•</span>
                    <span>{record.especialidade}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm mb-4" style={{ color: '#4E4D4D', lineHeight: '1.6' }}>
                {record.resumo}
              </p>

              <button
                onClick={() => onOpenRecord?.(record)}
                className="flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
                style={{ color: '#E79824' }}
              >
                Abrir registro completo
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      ))}

      {records.length === 0 && (
        <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
          <FileText size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
          <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
            Nenhum registro médico encontrado
          </p>
          <p className="text-xs" style={{ color: '#9D9D9D' }}>
            Este paciente ainda não possui histórico de atendimentos
          </p>
        </div>
      )}
    </div>
  );
}
