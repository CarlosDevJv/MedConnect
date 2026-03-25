import { useState } from 'react';
import { ChatSidebar } from '../components/clinic/ChatSidebar';
import { ChatWindow } from '../components/clinic/ChatWindow';
import { useBreakpoint } from '../hooks/useBreakpoint';

interface ChatUser {
  id: string;
  name: string;
  role: string;
  online: boolean;
  unreadCount?: number;
  lastMessage?: string;
}

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isSent: boolean;
  senderName?: string;
}

const chatUsers: ChatUser[] = [
  {
    id: '1',
    name: 'Recepção',
    role: 'Atendimento',
    online: true,
    unreadCount: 2,
    lastMessage: 'Paciente chegou para consulta',
  },
  {
    id: '2',
    name: 'Administrador',
    role: 'Administrativo',
    online: true,
    lastMessage: 'Relatório enviado',
  },
  {
    id: '3',
    name: 'Coordenação',
    role: 'Coordenação Médica',
    online: false,
    lastMessage: 'Reunião confirmada para amanhã',
  },
  {
    id: '4',
    name: 'CPD',
    role: 'Tecnologia da Informação',
    online: true,
    unreadCount: 1,
    lastMessage: 'Sistema atualizado',
  },
  {
    id: '5',
    name: 'Dra. Raquel',
    role: 'Cardiologista',
    online: true,
    lastMessage: 'Exame disponível',
  },
  {
    id: '6',
    name: 'Dr. João',
    role: 'Clínico Geral',
    online: false,
    lastMessage: 'Até amanhã!',
  },
];

const initialMessages: Record<string, Message[]> = {
  '1': [
    {
      id: '1',
      text: 'Bom dia! Temos um paciente aguardando para consulta.',
      timestamp: '09:30',
      isSent: false,
      senderName: 'Recepção',
    },
    {
      id: '2',
      text: 'Obrigado! Pode encaminhar em 5 minutos.',
      timestamp: '09:31',
      isSent: true,
    },
    {
      id: '3',
      text: 'Paciente chegou para consulta das 10h',
      timestamp: '09:58',
      isSent: false,
      senderName: 'Recepção',
    },
  ],
  '2': [
    {
      id: '1',
      text: 'Relatório mensal de faturamento está pronto.',
      timestamp: '14:20',
      isSent: false,
      senderName: 'Administrador',
    },
    {
      id: '2',
      text: 'Perfeito, vou verificar.',
      timestamp: '14:22',
      isSent: true,
    },
  ],
  '4': [
    {
      id: '1',
      text: 'Sistema foi atualizado com sucesso!',
      timestamp: '08:15',
      isSent: false,
      senderName: 'CPD',
    },
  ],
  '5': [
    {
      id: '1',
      text: 'Resultado do ecocardiograma do paciente Carlos está disponível.',
      timestamp: 'Ontem',
      isSent: false,
      senderName: 'Dra. Raquel',
    },
    {
      id: '2',
      text: 'Obrigado! Vou verificar.',
      timestamp: 'Ontem',
      isSent: true,
    },
  ],
};

export function InternalChat() {
  const [activeUserId, setActiveUserId] = useState('');
  const [messagesByUser, setMessagesByUser] = useState<Record<string, Message[]>>(initialMessages);
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'mobile';

  const activeUser = chatUsers.find(u => u.id === activeUserId);
  const currentMessages = messagesByUser[activeUserId] || [];

  const handleSendMessage = (messageText: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isSent: true,
    };

    setMessagesByUser({
      ...messagesByUser,
      [activeUserId]: [...currentMessages, newMessage],
    });
  };

  return (
    <main className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Left Sidebar - Users List - Hidden on mobile when chat is active */}
      {(!isMobile || !activeUserId) && (
        <div className={`${isMobile ? 'w-full' : 'w-80'} flex-shrink-0`}>
          <ChatSidebar
            users={chatUsers}
            activeUserId={activeUserId}
            onSelectUser={setActiveUserId}
          />
        </div>
      )}

      {/* Main Chat Window - Show on desktop always, mobile only when user selected */}
      {(!isMobile || activeUserId) && (
        <div className="flex-1">
          {activeUser ? (
            <ChatWindow
              userName={activeUser.name}
              userRole={activeUser.role}
              messages={currentMessages}
              onSendMessage={handleSendMessage}
              onBack={isMobile ? () => setActiveUserId('') : undefined}
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-white">
              <div className="text-center">
                <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                  Selecione uma conversa
                </p>
                <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
                  Escolha um usuário para iniciar o chat
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}