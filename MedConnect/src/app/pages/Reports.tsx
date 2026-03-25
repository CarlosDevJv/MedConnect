import { useState } from 'react';
import { Users, Calendar, DollarSign, XCircle } from 'lucide-react';
import { AnalyticsCard } from '../components/clinic/AnalyticsCard';
import { ChartContainer } from '../components/clinic/ChartContainer';
import { ReportsFilterBar } from '../components/clinic/ReportsFilterBar';
import { ReportTable } from '../components/clinic/ReportTable';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Mock analytics data
const analyticsMetrics = {
  totalPedidos: {
    value: '1,247',
    subtitle: 'Cadastros ativos',
    change: { value: '+18%', isPositive: true },
  },
  consultasRealizadas: {
    value: '186',
    subtitle: 'Neste mês',
    change: { value: '+22%', isPositive: true },
  },
  faturamentoMensal: {
    value: 'R$ 87.500',
    subtitle: 'Março 2026',
    change: { value: '+8,3%', isPositive: true },
  },
  consultasCanceladas: {
    value: '8',
    subtitle: '4,3% das agendadas',
    change: { value: '-15%', isPositive: true },
  },
};

// Chart data
const weeklyConsultationsData = [
  { day: 'Seg', consultas: 32 },
  { day: 'Ter', consultas: 28 },
  { day: 'Qua', consultas: 35 },
  { day: 'Qui', consultas: 42 },
  { day: 'Sex', consultas: 38 },
  { day: 'Sáb', consultas: 11 },
];

const monthlyRevenueData = [
  { mes: 'Set', valor: 72500 },
  { mes: 'Out', valor: 68200 },
  { mes: 'Nov', valor: 75800 },
  { mes: 'Dez', valor: 81200 },
  { mes: 'Jan', valor: 78900 },
  { mes: 'Fev', valor: 80800 },
  { mes: 'Mar', valor: 87500 },
];

const consultationsByDoctorData = [
  { name: 'Dr. João Silva', consultas: 68 },
  { name: 'Dra. Ana Paula', consultas: 52 },
  { name: 'Dr. Pedro Henrique', consultas: 41 },
  { name: 'Dra. Fernanda Lima', consultas: 25 },
];

const consultationTypesData = [
  { name: 'Primeira Consulta', value: 45, color: '#3B82F6' },
  { name: 'Retorno', value: 82, color: '#10B981' },
  { name: 'Consulta de Rotina', value: 38, color: '#E79824' },
  { name: 'Especializada', value: 21, color: '#8B5CF6' },
];

interface ReportActivity {
  id: string;
  paciente: string;
  medico: string;
  dataConsulta: string;
  tipoAtendimento: string;
  status: 'realizada' | 'agendada' | 'cancelada';
}

const mockActivities: ReportActivity[] = [
  {
    id: '1',
    paciente: 'Maria Aparecida Santos',
    medico: 'Dr. João Silva',
    dataConsulta: '13/03/2026 - 14:00',
    tipoAtendimento: 'Consulta de Rotina',
    status: 'realizada',
  },
  {
    id: '2',
    paciente: 'Carlos Eduardo Oliveira',
    medico: 'Dra. Ana Paula Costa',
    dataConsulta: '13/03/2026 - 15:00',
    tipoAtendimento: 'Retorno',
    status: 'realizada',
  },
  {
    id: '3',
    paciente: 'Fernanda Silva Rodrigues',
    medico: 'Dr. João Silva',
    dataConsulta: '13/03/2026 - 16:00',
    tipoAtendimento: 'Primeira Consulta',
    status: 'realizada',
  },
  {
    id: '4',
    paciente: 'Roberto Alves Pereira',
    medico: 'Dr. Pedro Henrique',
    dataConsulta: '14/03/2026 - 09:00',
    tipoAtendimento: 'Consulta Especializada',
    status: 'agendada',
  },
  {
    id: '5',
    paciente: 'Ana Clara Mendes',
    medico: 'Dr. João Silva',
    dataConsulta: '14/03/2026 - 10:00',
    tipoAtendimento: 'Retorno',
    status: 'agendada',
  },
  {
    id: '6',
    paciente: 'José Carlos Santos',
    medico: 'Dra. Ana Paula Costa',
    dataConsulta: '12/03/2026 - 11:00',
    tipoAtendimento: 'Consulta de Rotina',
    status: 'cancelada',
  },
  {
    id: '7',
    paciente: 'Paula Regina Lima',
    medico: 'Dr. João Silva',
    dataConsulta: '12/03/2026 - 14:30',
    tipoAtendimento: 'Retorno',
    status: 'realizada',
  },
  {
    id: '8',
    paciente: 'Ricardo Fernandes',
    medico: 'Dr. Pedro Henrique',
    dataConsulta: '11/03/2026 - 15:00',
    tipoAtendimento: 'Primeira Consulta',
    status: 'realizada',
  },
];

export function Reports() {
  const [activities] = useState<ReportActivity[]>(mockActivities);

  const handleExport = () => {
    alert('Exportando relatório em PDF...');
  };

  const handleRefresh = () => {
    alert('Atualizando dados...');
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
            Relatórios e Analytics
          </h1>
          <p className="text-sm" style={{ color: '#9D9D9D' }}>
            Análise de desempenho e métricas da clínica
          </p>
        </div>

        {/* Filters */}
        <ReportsFilterBar
          onExport={handleExport}
          onRefresh={handleRefresh}
        />

        {/* Analytics Summary Cards */}
        <div className="grid grid-cols-4 gap-6">
          <AnalyticsCard
            title="Total de Pedidos"
            value={analyticsMetrics.totalPedidos.value}
            subtitle={analyticsMetrics.totalPedidos.subtitle}
            icon={Users}
            color="blue"
            change={analyticsMetrics.totalPedidos.change}
          />
          <AnalyticsCard
            title="Consultas Realizadas"
            value={analyticsMetrics.consultasRealizadas.value}
            subtitle={analyticsMetrics.consultasRealizadas.subtitle}
            icon={Calendar}
            color="green"
            change={analyticsMetrics.consultasRealizadas.change}
          />
          <AnalyticsCard
            title="Faturamento Mensal"
            value={analyticsMetrics.faturamentoMensal.value}
            subtitle={analyticsMetrics.faturamentoMensal.subtitle}
            icon={DollarSign}
            color="orange"
            change={analyticsMetrics.faturamentoMensal.change}
          />
          <AnalyticsCard
            title="Consultas Canceladas"
            value={analyticsMetrics.consultasCanceladas.value}
            subtitle={analyticsMetrics.consultasCanceladas.subtitle}
            icon={XCircle}
            color="red"
            change={analyticsMetrics.consultasCanceladas.change}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Chart 1: Weekly Consultations - Bar Chart */}
          <ChartContainer
            title="Consultas por Dia da Semana"
            subtitle="Distribuição semanal de atendimentos"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyConsultationsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" />
                <XAxis
                  dataKey="day"
                  tick={{ fill: '#9D9D9D', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <YAxis
                  tick={{ fill: '#9D9D9D', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="consultas" fill="#E79824" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Chart 2: Monthly Revenue - Line Chart */}
          <ChartContainer
            title="Faturamento Mensal"
            subtitle="Evolução nos últimos 7 meses"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" />
                <XAxis
                  dataKey="mes"
                  tick={{ fill: '#9D9D9D', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <YAxis
                  tick={{ fill: '#9D9D9D', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                  tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Faturamento']}
                />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Chart 3: Consultations by Doctor - Bar Chart */}
          <ChartContainer
            title="Consultas por Médico"
            subtitle="Performance individual neste mês"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={consultationsByDoctorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" />
                <XAxis
                  type="number"
                  tick={{ fill: '#9D9D9D', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: '#9D9D9D', fontSize: 11 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="consultas" fill="#3B82F6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Chart 4: Consultation Types - Pie Chart */}
          <ChartContainer
            title="Tipos de Consulta"
            subtitle="Distribuição por categoria"
            height={320}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={consultationTypesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {consultationTypesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Recent Activity Report Table */}
        <div>
          <div className="mb-4">
            <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
              Atividades Recentes
            </h2>
            <p className="text-sm mt-1" style={{ color: '#9D9D9D' }}>
              {activities.length} atividade(s) registrada(s)
            </p>
          </div>
          <ReportTable activities={activities} />
        </div>
      </div>
    </main>
  );
}