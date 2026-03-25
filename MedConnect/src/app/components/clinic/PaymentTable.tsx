import { DollarSign, Edit, Eye, CreditCard, Banknote, Smartphone, Building } from 'lucide-react';
import { ClinicButton } from './ClinicButton';

interface PaymentRecord {
  id: string;
  paciente: string;
  medico: string;
  dataConsulta: string;
  tipoConsulta: string;
  formaPagamento: 'dinheiro' | 'cartao' | 'convenio' | 'pix';
  valor: number;
  status: 'pago' | 'pendente' | 'cancelado';
}

interface PaymentTableProps {
  records: PaymentRecord[];
  onRegisterPayment?: (record: PaymentRecord) => void;
  onEdit?: (record: PaymentRecord) => void;
  onViewDetails?: (record: PaymentRecord) => void;
}

const getPaymentIcon = (type: PaymentRecord['formaPagamento']) => {
  switch (type) {
    case 'dinheiro':
      return Banknote;
    case 'cartao':
      return CreditCard;
    case 'pix':
      return Smartphone;
    case 'convenio':
      return Building;
  }
};

const getPaymentLabel = (type: PaymentRecord['formaPagamento']) => {
  const labels = {
    dinheiro: 'Dinheiro',
    cartao: 'Cartão',
    pix: 'PIX',
    convenio: 'Convênio',
  };
  return labels[type];
};

const getStatusConfig = (status: PaymentRecord['status']) => {
  const configs = {
    pago: {
      bg: '#F0FDF4',
      text: '#10B981',
      label: 'Pago',
    },
    pendente: {
      bg: '#FEF3E7',
      text: '#E79824',
      label: 'Pendente',
    },
    cancelado: {
      bg: '#FEE2E2',
      text: '#EF4444',
      label: 'Cancelado',
    },
  };
  return configs[status];
};

export function PaymentTable({ records, onRegisterPayment, onEdit, onViewDetails }: PaymentTableProps) {
  if (records.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
        <DollarSign size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
          Nenhum registro financeiro encontrado
        </p>
        <p className="text-xs" style={{ color: '#9D9D9D' }}>
          Os registros de consultas e pagamentos aparecerão aqui
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: '#FCFCFC', borderBottom: '2px solid #F5F5F5' }}>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Paciente
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Médico
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Data
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Tipo
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Pagamento
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Valor
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => {
              const PaymentIcon = getPaymentIcon(record.formaPagamento);
              const statusConfig = getStatusConfig(record.status);

              return (
                <tr
                  key={record.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors group"
                  style={{ borderBottom: index === records.length - 1 ? 'none' : undefined }}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                      {record.paciente}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {record.medico}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {record.dataConsulta}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {record.tipoConsulta}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <PaymentIcon size={16} style={{ color: '#9D9D9D' }} />
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {getPaymentLabel(record.formaPagamento)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                      R$ {record.valor.toFixed(2)}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: statusConfig.bg,
                        color: statusConfig.text,
                      }}
                    >
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {record.status === 'pendente' && (
                        <ClinicButton
                          variant="primary"
                          size="sm"
                          onClick={() => onRegisterPayment?.(record)}
                        >
                          Registrar Pagamento
                        </ClinicButton>
                      )}
                      <button
                        onClick={() => onEdit?.(record)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Editar"
                      >
                        <Edit size={16} style={{ color: '#4E4D4D' }} />
                      </button>
                      <button
                        onClick={() => onViewDetails?.(record)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Ver detalhes"
                      >
                        <Eye size={16} style={{ color: '#4E4D4D' }} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
