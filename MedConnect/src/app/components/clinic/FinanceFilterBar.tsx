import { Search, Filter, Download } from 'lucide-react';
import { ClinicSelect } from './ClinicSelect';
import { ClinicButton } from './ClinicButton';

interface FinanceFilterBarProps {
  onSearch?: (query: string) => void;
  onFilterDate?: (date: string) => void;
  onFilterDoctor?: (doctor: string) => void;
  onFilterPayment?: (payment: string) => void;
  onFilterStatus?: (status: string) => void;
  onExport?: () => void;
}

export function FinanceFilterBar({
  onSearch,
  onFilterDate,
  onFilterDoctor,
  onFilterPayment,
  onFilterStatus,
  onExport,
}: FinanceFilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-100 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter size={18} style={{ color: '#E79824' }} />
          <h3 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
            Filtros
          </h3>
        </div>
        <ClinicButton
          variant="outline"
          size="sm"
          icon={<Download size={16} />}
          onClick={onExport}
        >
          Exportar
        </ClinicButton>
      </div>

      <div className="grid grid-cols-5 gap-4">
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
              placeholder="Buscar paciente..."
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E79824]"
              style={{ color: '#4E4D4D' }}
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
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
              { value: 'dr-pedro', label: 'Dr. Pedro Henrique' },
            ]}
            onChange={(e) => onFilterDoctor?.(e.target.value)}
          />
        </div>

        {/* Payment Method Filter */}
        <div className="col-span-1">
          <ClinicSelect
            options={[
              { value: '', label: 'Todas as formas' },
              { value: 'dinheiro', label: 'Dinheiro' },
              { value: 'cartao', label: 'Cartão' },
              { value: 'convenio', label: 'Convênio' },
              { value: 'pix', label: 'PIX' },
            ]}
            onChange={(e) => onFilterPayment?.(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="col-span-1">
          <ClinicSelect
            options={[
              { value: '', label: 'Todos os status' },
              { value: 'pago', label: 'Pago' },
              { value: 'pendente', label: 'Pendente' },
              { value: 'cancelado', label: 'Cancelado' },
            ]}
            onChange={(e) => onFilterStatus?.(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
