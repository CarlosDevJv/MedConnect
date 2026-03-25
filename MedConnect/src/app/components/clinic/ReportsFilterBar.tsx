import { Filter, Download, RefreshCw } from 'lucide-react';
import { ClinicSelect } from './ClinicSelect';
import { ClinicButton } from './ClinicButton';

interface ReportsFilterBarProps {
  onFilterPeriod?: (period: string) => void;
  onFilterDoctor?: (doctor: string) => void;
  onFilterType?: (type: string) => void;
  onExport?: () => void;
  onRefresh?: () => void;
}

export function ReportsFilterBar({
  onFilterPeriod,
  onFilterDoctor,
  onFilterType,
  onExport,
  onRefresh,
}: ReportsFilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter size={18} style={{ color: '#E79824' }} />
          <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
            Filtros
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <ClinicButton
            variant="outline"
            size="sm"
            icon={<RefreshCw size={16} />}
            onClick={onRefresh}
          >
            Atualizar
          </ClinicButton>
          <ClinicButton
            variant="outline"
            size="sm"
            icon={<Download size={16} />}
            onClick={onExport}
          >
            Exportar PDF
          </ClinicButton>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Period Filter */}
        <div>
          <ClinicSelect
            options={[
              { value: 'semana', label: 'Esta semana' },
              { value: 'mes', label: 'Este mês' },
              { value: 'trimestre', label: 'Últimos 3 meses' },
              { value: 'semestre', label: 'Últimos 6 meses' },
              { value: 'ano', label: 'Este ano' },
            ]}
            onChange={(e) => onFilterPeriod?.(e.target.value)}
          />
        </div>

        {/* Doctor Filter */}
        <div>
          <ClinicSelect
            options={[
              { value: '', label: 'Todos os médicos' },
              { value: 'dr-joao', label: 'Dr. João Silva' },
              { value: 'dra-ana', label: 'Dra. Ana Paula Costa' },
              { value: 'dr-pedro', label: 'Dr. Pedro Henrique' },
              { value: 'dra-fernanda', label: 'Dra. Fernanda Lima' },
            ]}
            onChange={(e) => onFilterDoctor?.(e.target.value)}
          />
        </div>

        {/* Consultation Type Filter */}
        <div>
          <ClinicSelect
            options={[
              { value: '', label: 'Todos os tipos' },
              { value: 'primeira', label: 'Primeira Consulta' },
              { value: 'retorno', label: 'Retorno' },
              { value: 'rotina', label: 'Consulta de Rotina' },
              { value: 'especializada', label: 'Consulta Especializada' },
            ]}
            onChange={(e) => onFilterType?.(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
