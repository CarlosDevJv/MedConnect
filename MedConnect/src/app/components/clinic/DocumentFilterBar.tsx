import { Search, Filter } from 'lucide-react';
import { ClinicSelect } from './ClinicSelect';

interface DocumentFilterBarProps {
  onSearch?: (query: string) => void;
  onFilterType?: (type: string) => void;
  onFilterDate?: (date: string) => void;
  onFilterDoctor?: (doctor: string) => void;
}

export function DocumentFilterBar({
  onSearch,
  onFilterType,
  onFilterDate,
  onFilterDoctor,
}: DocumentFilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-100 mb-4">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={18} style={{ color: '#E79824' }} />
        <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
          Filtros
        </h3>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Search */}
        <div className="col-span-1">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 transform -translate-y-1/2"
              style={{ color: '#9D9D9D' }}
            />
            <input
              type="text"
              placeholder="Buscar documento..."
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E79824]"
              style={{ color: '#4E4D4D' }}
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
        </div>

        {/* Type Filter */}
        <div className="col-span-1">
          <ClinicSelect
            options={[
              { value: '', label: 'Todos os tipos' },
              { value: 'exame', label: 'Exames' },
              { value: 'laudo', label: 'Laudos' },
              { value: 'documento', label: 'Documentos' },
              { value: 'receita', label: 'Receitas' },
              { value: 'atestado', label: 'Atestados' },
            ]}
            onChange={(e) => onFilterType?.(e.target.value)}
          />
        </div>

        {/* Date Filter */}
        <div className="col-span-1">
          <ClinicSelect
            options={[
              { value: '', label: 'Todas as datas' },
              { value: 'hoje', label: 'Hoje' },
              { value: 'semana', label: 'Esta semana' },
              { value: 'mes', label: 'Este mês' },
              { value: 'trimestre', label: 'Últimos 3 meses' },
              { value: 'ano', label: 'Este ano' },
            ]}
            onChange={(e) => onFilterDate?.(e.target.value)}
          />
        </div>

        {/* Doctor Filter */}
        <div className="col-span-1">
          <ClinicSelect
            options={[
              { value: '', label: 'Todos os médicos' },
              { value: 'dr-joao', label: 'Dr. João Silva' },
              { value: 'dra-ana', label: 'Dra. Ana Paula Costa' },
              { value: 'dr-pedro', label: 'Dr. Pedro Henrique Souza' },
              { value: 'dra-fernanda', label: 'Dra. Fernanda Lima' },
            ]}
            onChange={(e) => onFilterDoctor?.(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
