import { useState } from 'react';
import { DollarSign, TrendingUp, Clock, CheckCircle, Plus } from 'lucide-react';
import { FinanceCard } from '../components/clinic/FinanceCard';
import { FinanceFilterBar } from '../components/clinic/FinanceFilterBar';
import { PaymentTable } from '../components/clinic/PaymentTable';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicInput } from '../components/clinic/ClinicInput';
import { ClinicSelect } from '../components/clinic/ClinicSelect';

// Mock financial data
const financialSummary = {
  faturamentoDia: {
    value: 'R$ 3.450,00',
    subtitle: '8 consultas realizadas',
    trend: { value: '+12,5%', isPositive: true },
  },
  faturamentoMes: {
    value: 'R$ 87.500,00',
    subtitle: '186 consultas realizadas',
    trend: { value: '+8,3%', isPositive: true },
  },
  consultasPendentes: {
    value: '12',
    subtitle: 'R$ 6.200,00',
    trend: { value: '-15%', isPositive: true },
  },
  consultasPagas: {
    value: '186',
    subtitle: 'Este mês',
    trend: { value: '+22%', isPositive: true },
  },
};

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

const mockPaymentRecords: PaymentRecord[] = [
  {
    id: '1',
    paciente: 'Maria Aparecida Santos',
    medico: 'Dr. João Silva',
    dataConsulta: '13/03/2026',
    tipoConsulta: 'Consulta de Rotina',
    formaPagamento: 'pix',
    valor: 350.00,
    status: 'pago',
  },
  {
    id: '2',
    paciente: 'Carlos Eduardo Oliveira',
    medico: 'Dra. Ana Paula Costa',
    dataConsulta: '13/03/2026',
    tipoConsulta: 'Retorno',
    formaPagamento: 'cartao',
    valor: 250.00,
    status: 'pago',
  },
  {
    id: '3',
    paciente: 'Fernanda Silva Rodrigues',
    medico: 'Dr. João Silva',
    dataConsulta: '13/03/2026',
    tipoConsulta: 'Primeira Consulta',
    formaPagamento: 'convenio',
    valor: 0.00,
    status: 'pago',
  },
  {
    id: '4',
    paciente: 'Roberto Alves Pereira',
    medico: 'Dr. Pedro Henrique',
    dataConsulta: '13/03/2026',
    tipoConsulta: 'Consulta Especializada',
    formaPagamento: 'dinheiro',
    valor: 500.00,
    status: 'pendente',
  },
  {
    id: '5',
    paciente: 'Ana Clara Mendes',
    medico: 'Dr. João Silva',
    dataConsulta: '12/03/2026',
    tipoConsulta: 'Retorno',
    formaPagamento: 'pix',
    valor: 250.00,
    status: 'pago',
  },
  {
    id: '6',
    paciente: 'José Carlos Santos',
    medico: 'Dra. Ana Paula Costa',
    dataConsulta: '12/03/2026',
    tipoConsulta: 'Avaliação Cardiológica',
    formaPagamento: 'cartao',
    valor: 450.00,
    status: 'pago',
  },
  {
    id: '7',
    paciente: 'Paula Regina Lima',
    medico: 'Dr. João Silva',
    dataConsulta: '12/03/2026',
    tipoConsulta: 'Consulta de Rotina',
    formaPagamento: 'convenio',
    valor: 0.00,
    status: 'pago',
  },
  {
    id: '8',
    paciente: 'Ricardo Fernandes',
    medico: 'Dr. Pedro Henrique',
    dataConsulta: '11/03/2026',
    tipoConsulta: 'Primeira Consulta',
    formaPagamento: 'pix',
    valor: 400.00,
    status: 'pendente',
  },
  {
    id: '9',
    paciente: 'Juliana Costa Silva',
    medico: 'Dra. Ana Paula Costa',
    dataConsulta: '11/03/2026',
    tipoConsulta: 'Retorno',
    formaPagamento: 'dinheiro',
    valor: 250.00,
    status: 'pago',
  },
  {
    id: '10',
    paciente: 'Marcos Vinícius Souza',
    medico: 'Dr. João Silva',
    dataConsulta: '11/03/2026',
    tipoConsulta: 'Consulta de Rotina',
    formaPagamento: 'cartao',
    valor: 350.00,
    status: 'pendente',
  },
];

export function Finance() {
  const [records, setRecords] = useState<PaymentRecord[]>(mockPaymentRecords);
  const [filteredRecords, setFilteredRecords] = useState<PaymentRecord[]>(mockPaymentRecords);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<PaymentRecord | null>(null);

  // Payment form state
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentNotes, setPaymentNotes] = useState('');

  const handleRegisterPayment = (record: PaymentRecord) => {
    setSelectedRecord(record);
    setIsPaymentModalOpen(true);
  };

  const handleEdit = (record: PaymentRecord) => {
    setSelectedRecord(record);
    setIsEditModalOpen(true);
  };

  const handleViewDetails = (record: PaymentRecord) => {
    setSelectedRecord(record);
    setIsDetailsModalOpen(true);
  };

  const handleSavePayment = () => {
    if (!paymentMethod) {
      alert('Por favor, selecione a forma de pagamento');
      return;
    }

    if (selectedRecord) {
      // Update the record status to paid
      const updatedRecords = records.map(r =>
        r.id === selectedRecord.id
          ? { ...r, status: 'pago' as const, formaPagamento: paymentMethod as any }
          : r
      );
      setRecords(updatedRecords);
      setFilteredRecords(updatedRecords);

      // Reset form
      setPaymentMethod('');
      setPaymentNotes('');
      setIsPaymentModalOpen(false);
      setSelectedRecord(null);

      alert('Pagamento registrado com sucesso!');
    }
  };

  const handleSearch = (query: string) => {
    const filtered = records.filter(record =>
      record.paciente.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRecords(filtered);
  };

  const handleFilterStatus = (status: string) => {
    if (!status) {
      setFilteredRecords(records);
    } else {
      setFilteredRecords(records.filter(record => record.status === status));
    }
  };

  const handleFilterPayment = (payment: string) => {
    if (!payment) {
      setFilteredRecords(records);
    } else {
      setFilteredRecords(records.filter(record => record.formaPagamento === payment));
    }
  };

  const handleExport = () => {
    alert('Exportando relatório financeiro em formato CSV...');
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
              Financeiro e Faturamento
            </h1>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              Gestão de pagamentos e controle financeiro da clínica
            </p>
          </div>
          <ClinicButton
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={() => {
              setSelectedRecord(null);
              setIsPaymentModalOpen(true);
            }}
          >
            Registrar pagamento
          </ClinicButton>
        </div>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-4 gap-6">
          <FinanceCard
            title="Faturamento do Dia"
            value={financialSummary.faturamentoDia.value}
            subtitle={financialSummary.faturamentoDia.subtitle}
            icon={DollarSign}
            color="green"
            trend={financialSummary.faturamentoDia.trend}
          />
          <FinanceCard
            title="Faturamento do Mês"
            value={financialSummary.faturamentoMes.value}
            subtitle={financialSummary.faturamentoMes.subtitle}
            icon={TrendingUp}
            color="blue"
            trend={financialSummary.faturamentoMes.trend}
          />
          <FinanceCard
            title="Consultas Pendentes"
            value={financialSummary.consultasPendentes.value}
            subtitle={financialSummary.consultasPendentes.subtitle}
            icon={Clock}
            color="orange"
            trend={financialSummary.consultasPendentes.trend}
          />
          <FinanceCard
            title="Consultas Pagas"
            value={financialSummary.consultasPagas.value}
            subtitle={financialSummary.consultasPagas.subtitle}
            icon={CheckCircle}
            color="green"
            trend={financialSummary.consultasPagas.trend}
          />
        </div>

        {/* Filters */}
        <FinanceFilterBar
          onSearch={handleSearch}
          onFilterPayment={handleFilterPayment}
          onFilterStatus={handleFilterStatus}
          onExport={handleExport}
        />

        {/* Payment Records Table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
              Registros Financeiros
            </h2>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              {filteredRecords.length} registro(s) encontrado(s)
            </p>
          </div>
          <PaymentTable
            records={filteredRecords}
            onRegisterPayment={handleRegisterPayment}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        </div>
      </div>

      {/* Payment Registration Modal */}
      <ClinicModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setSelectedRecord(null);
          setPaymentMethod('');
          setPaymentNotes('');
        }}
        title="Registrar Pagamento"
        size="md"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsPaymentModalOpen(false);
                setSelectedRecord(null);
                setPaymentMethod('');
                setPaymentNotes('');
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={handleSavePayment}>
              Salvar Pagamento
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          {selectedRecord ? (
            <>
              {/* Consultation Info */}
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
                <h4 className="text-xs font-medium mb-2" style={{ color: '#9D9D9D' }}>
                  Informações da Consulta
                </h4>
                <div className="space-y-1">
                  <p className="text-sm font-semibold" style={{ color: '#E79824' }}>
                    {selectedRecord.paciente}
                  </p>
                  <p className="text-xs" style={{ color: '#4E4D4D' }}>
                    {selectedRecord.tipoConsulta} - {selectedRecord.medico}
                  </p>
                  <p className="text-xs" style={{ color: '#9D9D9D' }}>
                    Data: {selectedRecord.dataConsulta}
                  </p>
                </div>
              </div>

              {/* Payment Value */}
              <div className="p-4 rounded-lg border-2 border-green-200" style={{ backgroundColor: '#F0FDF4' }}>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Valor da Consulta
                </p>
                <p className="text-2xl font-bold" style={{ color: '#10B981' }}>
                  R$ {selectedRecord.valor.toFixed(2)}
                </p>
              </div>
            </>
          ) : (
            <>
              {/* New Payment - Patient Selection */}
              <ClinicSelect
                label="Selecionar Paciente *"
                options={[
                  { value: '', label: 'Selecione um paciente...' },
                  ...records.filter(r => r.status === 'pendente').map(r => ({
                    value: r.id,
                    label: `${r.paciente} - ${r.tipoConsulta} (${r.dataConsulta})`,
                  })),
                ]}
                onChange={(e) => {
                  const record = records.find(r => r.id === e.target.value);
                  setSelectedRecord(record || null);
                }}
              />
            </>
          )}

          {/* Payment Method */}
          <ClinicSelect
            label="Forma de Pagamento *"
            options={[
              { value: '', label: 'Selecione a forma de pagamento...' },
              { value: 'dinheiro', label: 'Dinheiro' },
              { value: 'cartao', label: 'Cartão de Crédito/Débito' },
              { value: 'pix', label: 'PIX' },
              { value: 'convenio', label: 'Convênio' },
            ]}
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />

          {/* Optional Notes */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Observações (opcional)
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Adicione observações sobre o pagamento..."
              style={{ color: '#4E4D4D' }}
              value={paymentNotes}
              onChange={(e) => setPaymentNotes(e.target.value)}
            />
          </div>
        </div>
      </ClinicModal>

      {/* Edit Modal */}
      <ClinicModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedRecord(null);
        }}
        title="Editar Cobrança"
        size="md"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsEditModalOpen(false);
                setSelectedRecord(null);
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton
              variant="primary"
              onClick={() => {
                alert('Cobrança atualizada com sucesso!');
                setIsEditModalOpen(false);
                setSelectedRecord(null);
              }}
            >
              Salvar Alterações
            </ClinicButton>
          </>
        }
      >
        {selectedRecord && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FCFCFC' }}>
              <p className="text-sm font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                {selectedRecord.paciente}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                {selectedRecord.tipoConsulta} - {selectedRecord.dataConsulta}
              </p>
            </div>

            <ClinicInput
              label="Valor da Consulta"
              type="number"
              value={selectedRecord.valor.toString()}
              placeholder="0.00"
            />

            <ClinicSelect
              label="Forma de Pagamento"
              options={[
                { value: 'dinheiro', label: 'Dinheiro' },
                { value: 'cartao', label: 'Cartão' },
                { value: 'pix', label: 'PIX' },
                { value: 'convenio', label: 'Convênio' },
              ]}
              value={selectedRecord.formaPagamento}
            />

            <ClinicSelect
              label="Status"
              options={[
                { value: 'pago', label: 'Pago' },
                { value: 'pendente', label: 'Pendente' },
                { value: 'cancelado', label: 'Cancelado' },
              ]}
              value={selectedRecord.status}
            />
          </div>
        )}
      </ClinicModal>

      {/* Details Modal */}
      <ClinicModal
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedRecord(null);
        }}
        title="Detalhes do Pagamento"
        size="md"
      >
        {selectedRecord && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Paciente
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.paciente}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Médico Responsável
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.medico}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Data da Consulta
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.dataConsulta}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Tipo de Consulta
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.tipoConsulta}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Forma de Pagamento
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.formaPagamento.charAt(0).toUpperCase() + selectedRecord.formaPagamento.slice(1)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                  Status
                </p>
                <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                  {selectedRecord.status.charAt(0).toUpperCase() + selectedRecord.status.slice(1)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg border-2 border-green-200" style={{ backgroundColor: '#F0FDF4' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
                Valor Total
              </p>
              <p className="text-2xl font-bold" style={{ color: '#10B981' }}>
                R$ {selectedRecord.valor.toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </ClinicModal>
    </main>
  );
}
