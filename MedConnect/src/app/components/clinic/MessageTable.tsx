import { Mail, MessageSquare, Smartphone, CheckCircle, Clock } from 'lucide-react';

interface Message {
  id: string;
  paciente: string;
  tipo: 'sms' | 'whatsapp' | 'email';
  conteudo: string;
  dataEnvio: string;
  status: 'enviado' | 'pendente' | 'falhou';
}

interface MessageTableProps {
  messages: Message[];
}

const getMessageIcon = (tipo: Message['tipo']) => {
  switch (tipo) {
    case 'sms':
      return Smartphone;
    case 'whatsapp':
      return MessageSquare;
    case 'email':
      return Mail;
  }
};

const getMessageTypeLabel = (tipo: Message['tipo']) => {
  const labels = {
    sms: 'SMS',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
  };
  return labels[tipo];
};

const getMessageTypeColor = (tipo: Message['tipo']) => {
  const colors = {
    sms: '#3B82F6',
    whatsapp: '#10B981',
    email: '#8B5CF6',
  };
  return colors[tipo];
};

const getStatusConfig = (status: Message['status']) => {
  const configs = {
    enviado: {
      bg: '#F0FDF4',
      text: '#10B981',
      label: 'Enviado',
      icon: CheckCircle,
    },
    pendente: {
      bg: '#FEF3E7',
      text: '#E79824',
      label: 'Pendente',
      icon: Clock,
    },
    falhou: {
      bg: '#FEE2E2',
      text: '#EF4444',
      label: 'Falhou',
      icon: Clock,
    },
  };
  return configs[status];
};

export function MessageTable({ messages }: MessageTableProps) {
  if (messages.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
        <MessageSquare size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
          Nenhuma mensagem encontrada
        </p>
        <p className="text-xs" style={{ color: '#9D9D9D' }}>
          Envie a primeira mensagem aos seus pedidos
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
                Tipo
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Conteúdo
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Data de Envio
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message, index) => {
              const Icon = getMessageIcon(message.tipo);
              const statusConfig = getStatusConfig(message.status);
              const StatusIcon = statusConfig.icon;

              return (
                <tr
                  key={message.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  style={{ borderBottom: index === messages.length - 1 ? 'none' : undefined }}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                      {message.paciente}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Icon size={16} style={{ color: getMessageTypeColor(message.tipo) }} />
                      <span className="text-sm" style={{ color: '#4E4D4D' }}>
                        {getMessageTypeLabel(message.tipo)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm truncate max-w-md" style={{ color: '#4E4D4D' }}>
                      {message.conteudo}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm" style={{ color: '#4E4D4D' }}>
                      {message.dataEnvio}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1"
                        style={{
                          backgroundColor: statusConfig.bg,
                          color: statusConfig.text,
                        }}
                      >
                        <StatusIcon size={12} />
                        {statusConfig.label}
                      </span>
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