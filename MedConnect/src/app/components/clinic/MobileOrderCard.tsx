import { CheckCircle2, Clock, MoreVertical } from 'lucide-react';

interface Order {
  id: string;
  paciente: string;
  profissional: string;
  dataPedido: string;
  status: string;
  statusType: 'progress' | 'received';
}

interface MobileOrderCardProps {
  order: Order;
  isSelected: boolean;
  onSelect: (orderId: string) => void;
  onAction: (orderId: string) => void;
}

export function MobileOrderCard({ order, isSelected, onSelect, onAction }: MobileOrderCardProps) {
  const getStatusBadge = () => {
    if (order.statusType === 'progress') {
      return (
        <span 
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
        >
          <Clock size={12} />
          Em andamento
        </span>
      );
    } else {
      return (
        <span 
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#E8F5E9', color: '#2E7D32' }}
        >
          <CheckCircle2 size={12} />
          Recebido
        </span>
      );
    }
  };

  return (
    <div 
      className="bg-white border border-gray-100 rounded-lg p-4 active:bg-gray-50 transition-colors"
      style={{ minHeight: '44px' }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Checkbox + Content */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <input 
            type="checkbox" 
            className="mt-1 rounded"
            checked={isSelected}
            onChange={() => onSelect(order.id)}
          />
          
          <div className="flex-1 min-w-0">
            {/* Order ID + Status */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <p className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
                {order.id}
              </p>
              {getStatusBadge()}
            </div>
            
            {/* Patient Name */}
            <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
              {order.paciente}
            </p>
            
            {/* Professional + Date */}
            <div className="space-y-0.5">
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                <span className="font-medium">Profissional:</span> {order.profissional}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                <span className="font-medium">Data:</span> {order.dataPedido}
              </p>
            </div>
          </div>
        </div>

        {/* Actions Button */}
        <button 
          className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
          onClick={() => onAction(order.id)}
        >
          <MoreVertical size={18} style={{ color: '#9D9D9D' }} />
        </button>
      </div>
    </div>
  );
}
