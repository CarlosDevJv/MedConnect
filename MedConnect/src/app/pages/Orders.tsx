import { useState } from 'react';
import { Link } from 'react-router';
import { Plus, MoreVertical, ArrowUpDown, CheckCircle2, Clock, AlertCircle, Info } from 'lucide-react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { MobileOrderCard } from '../components/clinic/MobileOrderCard';
import { PatientFormModal } from '../components/clinic/PatientFormModal';

// Mock data - mantendo os mesmos pacientes do projeto, mas adicionando informações de pedidos
const mockOrders = [
  {
    id: '#1423',
    paciente: 'Maria Aparecida Santos',
    profissional: 'Dr. Carlos Alberto Ferreira',
    dataPedido: '16/03/2026',
    status: 'Em andamento',
    statusType: 'progress' as const,
  },
  {
    id: '#1422',
    paciente: 'João Carlos Silva',
    profissional: 'Dra. Mariana Oliveira Santos',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1421',
    paciente: 'Ana Paula Rodrigues',
    profissional: 'Dr. Rafael Henrique Costa',
    dataPedido: '16/03/2026',
    status: 'Em andamento',
    statusType: 'progress' as const,
  },
  {
    id: '#1420',
    paciente: 'Carlos Eduardo Oliveira',
    profissional: 'Dra. Juliana Cardoso Lima',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1419',
    paciente: 'Fernanda Silva Rodrigues',
    profissional: 'Dr. Pedro Augusto Silva',
    dataPedido: '16/03/2026',
    status: 'Em andamento',
    statusType: 'progress' as const,
  },
  {
    id: '#1418',
    paciente: 'Roberto Alves Pereira',
    profissional: 'Dra. Fernanda Cristina Alves',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1417',
    paciente: 'Juliana Costa Mendes',
    profissional: 'Dr. Roberto Carlos Mendes',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1416',
    paciente: 'Ricardo Santos Lima',
    profissional: 'Dra. Camila Rodrigues Pereira',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1415',
    paciente: 'Patricia Ferreira Gomes',
    profissional: 'Dr. Leonardo Souza Martins',
    dataPedido: '16/03/2026',
    status: 'Em andamento',
    statusType: 'progress' as const,
  },
  {
    id: '#1414',
    paciente: 'Marcos Paulo Almeida',
    profissional: 'Dra. Patrícia Helena Dias',
    dataPedido: '16/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1413',
    paciente: 'Beatriz Sousa Santos',
    profissional: 'Dr. Anderson Luiz Barbosa',
    dataPedido: '14/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
  {
    id: '#1412',
    paciente: 'André Luiz Costa',
    profissional: 'Dra. Vanessa Costa Ribeiro',
    dataPedido: '14/03/2026',
    status: 'Recebido',
    statusType: 'received' as const,
  },
];

export function Orders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const breakpoint = useBreakpoint();

  // Filter orders based on search query
  const filteredOrders = mockOrders.filter((order) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        order.id.toLowerCase().includes(query) ||
        order.paciente.toLowerCase().includes(query) ||
        order.profissional.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedOrders([]);
      setSelectAll(false);
    } else {
      setSelectedOrders(filteredOrders.map(order => order.id));
      setSelectAll(true);
    }
  };

  const handleSelectOrder = (orderId: string) => {
    const newSelectedOrders = selectedOrders.includes(orderId)
      ? selectedOrders.filter(id => id !== orderId)
      : [...selectedOrders, orderId];
    
    setSelectedOrders(newSelectedOrders);
    setSelectAll(newSelectedOrders.length === filteredOrders.length);
  };

  const getStatusBadge = (order: typeof mockOrders[0]) => {
    if (order.statusType === 'progress') {
      return (
        <span 
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
        >
          <Clock size={12} />
          Em andamento
        </span>
      );
    } else {
      return (
        <span 
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#E8F5E9', color: '#2E7D32' }}
        >
          <CheckCircle2 size={12} />
          Recebido
        </span>
      );
    }
  };

  const isMobile = breakpoint === 'mobile';
  const isTablet = breakpoint === 'tablet';

  return (
    <main className="flex-1 overflow-y-auto" style={{ backgroundColor: '#FCFCFC' }}>
      <div className="p-4 md:p-6 space-y-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm" style={{ color: '#9D9D9D' }}>
          <Link to="/" className="hover:underline">Início</Link>
          <span>/</span>
          <span style={{ color: '#4E4D4D' }}>Pedidos</span>
        </div>

        {/* Top Bar with Filters and Actions */}
        <div className="bg-white rounded-lg border border-gray-100 p-3 md:p-4">
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            {/* Começar com Dropdown - Hide on mobile */}
            {!isMobile && (
              <select 
                className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] min-w-[180px]"
                style={{ color: '#4E4D4D' }}
              >
                <option>Começar com</option>
                <option>Todos os pedidos</option>
                <option>Em andamento</option>
                <option>Recebidos</option>
              </select>
            )}

            {/* Search Input */}
            <input
              type="text"
              placeholder={isMobile ? "Buscar pedido..." : "Digite o nome ou número do pedido"}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] flex-1 min-w-[150px]"
              style={{ color: '#4E4D4D', minHeight: '44px' }}
            />

            {/* Filtrar Button - Compact on mobile */}
            {!isMobile && (
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm" style={{ color: '#4E4D4D' }}>Filtrar</span>
              </button>
            )}

            {/* Mais Filtros Button */}
            <button 
              className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF', minHeight: '44px' }}
            >
              <Plus size={16} />
              {!isMobile && <span className="text-sm">Mais filtros</span>}
            </button>

            {/* Ações Dropdown - Hide on mobile */}
            {!isMobile && (
              <select 
                className="text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824]"
                style={{ color: '#4E4D4D' }}
              >
                <option>Ações</option>
                <option>Exportar selecionados</option>
                <option>Atualizar status</option>
                <option>Enviar notificação</option>
              </select>
            )}

            {/* Novo Pedido Button */}
            <button 
              className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg hover:opacity-90 transition-opacity ml-auto"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF', minHeight: '44px' }}
              onClick={() => setIsNewPatientModalOpen(true)}
            >
              <Plus size={16} />
              <span className="text-sm">{isMobile ? "Novo" : "Novo Pedido"}</span>
            </button>
          </div>
        </div>

        {/* Mobile: List View */}
        {isMobile ? (
          <div className="space-y-3">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-100 p-8 text-center">
                <p className="text-sm" style={{ color: '#9D9D9D' }}>
                  Nenhum pedido encontrado
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <MobileOrderCard
                  key={order.id}
                  order={order}
                  isSelected={selectedOrders.includes(order.id)}
                  onSelect={handleSelectOrder}
                  onAction={(orderId) => console.log('Actions for order:', orderId)}
                />
              ))
            )}
          </div>
        ) : (
          /* Desktop & Tablet: Table View */
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead style={{ backgroundColor: '#FCFCFC' }}>
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium w-12" style={{ color: '#4E4D4D' }}>
                    <input 
                      type="checkbox" 
                      className="rounded"
                      checked={selectAll}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    <button className="flex items-center gap-1 hover:text-[#E79824]">
                      Nº
                      <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    <button className="flex items-center gap-1 hover:text-[#E79824]">
                      Nome do Paciente
                      <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    <button className="flex items-center gap-1 hover:text-[#E79824]">
                      Nome do Profissional
                      <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    <button className="flex items-center gap-1 hover:text-[#E79824]">
                      Data do pedido
                      <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium" style={{ color: '#4E4D4D' }}>
                    <button className="flex items-center gap-1 hover:text-[#E79824]">
                      Status
                      <ArrowUpDown size={14} />
                    </button>
                  </th>
                  <th className="text-center px-4 py-3 text-sm font-medium w-12" style={{ color: '#4E4D4D' }}>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12">
                      <p className="text-sm" style={{ color: '#9D9D9D' }}>
                        Nenhum pedido encontrado
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr 
                      key={order.id}
                      className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <input 
                          type="checkbox" 
                          className="rounded"
                          checked={selectedOrders.includes(order.id)}
                          onChange={() => handleSelectOrder(order.id)}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                          {order.id}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                          {order.paciente}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm" style={{ color: '#4E4D4D' }}>
                          {order.profissional}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm" style={{ color: '#4E4D4D' }}>
                          {order.dataPedido}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        {getStatusBadge(order)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Actions for order:', order.id);
                          }}
                        >
                          <MoreVertical size={16} style={{ color: '#9D9D9D' }} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-xs md:text-sm" style={{ color: '#9D9D9D' }}>
            Mostrando {filteredOrders.length} de {mockOrders.length} pedidos
          </p>
          <div className="flex gap-2">
            <button 
              className="px-3 md:px-4 py-2 border border-gray-200 rounded-lg text-xs md:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              style={{ color: '#4E4D4D', minHeight: '44px' }}
              disabled
            >
              Anterior
            </button>
            <button 
              className="px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium"
              style={{ backgroundColor: '#E79824', color: '#FFFFFF', minHeight: '44px' }}
            >
              1
            </button>
            <button 
              className="px-3 md:px-4 py-2 border border-gray-200 rounded-lg text-xs md:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              style={{ color: '#4E4D4D', minHeight: '44px' }}
              disabled
            >
              Próxima
            </button>
          </div>
        </div>
      </div>

      {/* New Patient Modal */}
      <PatientFormModal
        isOpen={isNewPatientModalOpen}
        onClose={() => setIsNewPatientModalOpen(false)}
        mode="create"
      />
    </main>
  );
}