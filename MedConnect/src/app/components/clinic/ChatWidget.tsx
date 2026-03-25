import { useState } from 'react';
import { MessageSquare, X, Search, UserPlus, Send, Paperclip, Smile, Circle } from 'lucide-react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface ChatUser {
  id: string;
  name: string;
  role: string;
  online: boolean;
  unreadCount?: number;
  lastMessage?: string;
  timestamp?: string;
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
    id: '3',
    name: 'Recepção',
    role: 'Atendimento',
    online: true,
    unreadCount: 2,
    lastMessage: 'Paciente chegou para consulta',
    timestamp: '09:58',
  },
  {
    id: '4',
    name: 'Administrador',
    role: 'Administrativo',
    online: true,
    lastMessage: 'Relatório enviado',
    timestamp: '14:20',
  },
  {
    id: '2',
    name: 'Coordenação',
    role: 'Coordenação Médica',
    online: false,
    lastMessage: 'Reunião confirmada para amanhã',
    timestamp: '12/03/26',
  },
  {
    id: '1',
    name: 'CPD',
    role: 'Tecnologia da Informação',
    online: true,
    unreadCount: 1,
    lastMessage: 'Sistema atualizado',
    timestamp: '08:15',
  },
  {
    id: '5',
    name: 'Dra. Raquel',
    role: 'Cardiologista',
    online: true,
    lastMessage: 'Exame disponível',
    timestamp: 'Ontem',
  },
  {
    id: '6',
    name: 'Dr. João',
    role: 'Clínico Geral',
    online: false,
    lastMessage: 'Até amanhã!',
    timestamp: 'Ontem',
  },
];

const mockMessages: Record<string, Message[]> = {
  '1': [
    {
      id: '1',
      text: 'Sistema foi atualizado com sucesso!',
      timestamp: '08:15',
      isSent: false,
      senderName: 'CPD',
    },
  ],
  '3': [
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
  '4': [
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

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState<'list' | 'chat'>('list');
  const [activeUserId, setActiveUserId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [messagesByUser, setMessagesByUser] = useState<Record<string, Message[]>>(mockMessages);
  const [messageText, setMessageText] = useState('');
  const breakpoint = useBreakpoint();

  const activeUser = chatUsers.find(u => u.id === activeUserId);
  const currentMessages = messagesByUser[activeUserId] || [];

  const totalUnread = chatUsers.reduce((sum, user) => sum + (user.unreadCount || 0), 0);

  const handleOpenChat = (userId: string) => {
    setActiveUserId(userId);
    setActiveView('chat');
  };

  const handleBackToList = () => {
    setActiveView('list');
    setActiveUserId('');
  };

  const handleSendMessage = () => {
    if (messageText.trim() && activeUserId) {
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
      setMessageText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredUsers = chatUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isMobile = breakpoint === 'mobile';

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`fixed ${isMobile ? 'bottom-20' : 'bottom-6'} right-6 p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-50`}
          style={{ backgroundColor: '#E79824', minWidth: '56px', minHeight: '56px' }}
        >
          <MessageSquare size={24} style={{ color: '#FFFFFF' }} />
          {totalUnread > 0 && (
            <span
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold"
              style={{ backgroundColor: '#EF4444', color: '#FFFFFF' }}
            >
              {totalUnread}
            </span>
          )}
        </button>
      )}

      {/* Chat Widget - Full screen on mobile, Popup on desktop */}
      {isOpen && (
        <>
          {/* Mobile: Full screen modal with backdrop */}
          {isMobile && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setIsOpen(false)} />
          )}
          
          <div
            className={`fixed bg-white z-50 flex flex-col ${
              isMobile 
                ? 'inset-0' 
                : 'bottom-6 right-6 rounded-lg shadow-2xl'
            }`}
            style={isMobile ? {} : { width: '380px', height: '600px', border: '1px solid #E5E5E5' }}
          >
            {/* Header */}
            <div className={`flex items-center justify-between p-4 border-b border-gray-200 ${isMobile ? 'sticky top-0 bg-white z-10' : ''}`}>
              <div className="flex items-center gap-2">
                <MessageSquare size={20} style={{ color: '#E79824' }} />
                <h3 className="font-semibold text-sm" style={{ color: '#4E4D4D' }}>
                  {activeView === 'list' ? 'Chat Interno' : activeUser?.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {activeView === 'chat' && (
                  <button
                    onClick={handleBackToList}
                    className="text-xs px-3 py-1 rounded-lg hover:bg-gray-100"
                    style={{ color: '#E79824', minHeight: '44px' }}
                  >
                    ← Voltar
                  </button>
                )}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setActiveView('list');
                    setActiveUserId('');
                  }}
                  className={`p-2 hover:bg-gray-100 rounded ${isMobile ? 'min-w-[44px] min-h-[44px]' : ''}`}
                >
                  <X size={18} style={{ color: '#9D9D9D' }} />
                </button>
              </div>
            </div>

            {/* Content */}
            {activeView === 'list' ? (
              <>
                {/* Search Bar */}
                <div className="p-3 border-b border-gray-100">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Pesquisar no chat"
                      className={`w-full pl-3 pr-10 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E79824] ${
                        isMobile ? 'py-3' : 'py-2'
                      }`}
                      style={{ color: '#4E4D4D', minHeight: isMobile ? '44px' : 'auto' }}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#9D9D9D' }} />
                  </div>
                </div>

                {/* Add Users Button */}
                <div className="p-3 border-b border-gray-100">
                  <button className={`w-full flex items-center justify-center gap-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors ${
                    isMobile ? 'py-3' : 'py-2'
                  }`} style={{ minHeight: isMobile ? '44px' : 'auto' }}>
                    <UserPlus size={16} style={{ color: '#4E4D4D' }} />
                    <span className="text-sm" style={{ color: '#4E4D4D' }}>
                      Adicionar usuários
                    </span>
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100">
                  <button
                    className={`flex-1 text-xs font-medium border-b-2 transition-colors ${
                      isMobile ? 'py-3' : 'py-2'
                    }`}
                    style={{ borderColor: '#E79824', color: '#E79824' }}
                  >
                    Mensagens no chat
                  </button>
                  <button
                    className={`flex-1 text-xs font-medium border-b-2 border-transparent transition-colors ${
                      isMobile ? 'py-3' : 'py-2'
                    }`}
                    style={{ color: '#9D9D9D' }}
                  >
                    Todos os usuários
                  </button>
                </div>

                {/* Users List */}
                <div className="flex-1 overflow-y-auto chat-scrollbar">
                  {filteredUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => handleOpenChat(user.id)}
                      className={`w-full flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                        isMobile ? 'p-4' : 'p-3'
                      }`}
                      style={{ minHeight: isMobile ? '60px' : 'auto' }}
                    >
                      <div className="relative flex-shrink-0">
                        <div className={`rounded-full bg-gray-200 flex items-center justify-center ${
                          isMobile ? 'w-12 h-12' : 'w-10 h-10'
                        }`}>
                          <span className="text-sm font-medium" style={{ color: '#9D9D9D' }}>
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        {user.online && (
                          <Circle
                            size={10}
                            className="absolute bottom-0 right-0 fill-current"
                            style={{ color: '#10B981' }}
                          />
                        )}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: '#4E4D4D' }}>
                          {user.name}
                        </p>
                        <p className="text-xs truncate" style={{ color: '#9D9D9D' }}>
                          {user.lastMessage || user.role}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs" style={{ color: '#9D9D9D' }}>
                          {user.timestamp}
                        </span>
                        {user.unreadCount && user.unreadCount > 0 && (
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
                          >
                            {user.unreadCount}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 chat-scrollbar" style={{ backgroundColor: '#FCFCFC' }}>
                  {currentMessages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-xs" style={{ color: '#9D9D9D' }}>
                        Nenhuma mensagem ainda
                      </p>
                    </div>
                  ) : (
                    currentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isSent ? 'justify-end' : 'justify-start'} mb-3`}
                      >
                        <div className={`max-w-[70%] ${message.isSent ? 'items-end' : 'items-start'} flex flex-col`}>
                          {!message.isSent && message.senderName && (
                            <p className="text-xs mb-1 px-1" style={{ color: '#9D9D9D' }}>
                              {message.senderName}
                            </p>
                          )}
                          <div
                            className="px-3 py-2 rounded-lg"
                            style={
                              message.isSent
                                ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                                : { backgroundColor: '#F5F5F5', color: '#4E4D4D' }
                            }
                          >
                            <p className="text-xs" style={{ lineHeight: '1.4' }}>
                              {message.text}
                            </p>
                          </div>
                          <p className="text-xs mt-1 px-1" style={{ color: '#9D9D9D' }}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Message Input */}
                <div className={`p-3 border-t border-gray-200 ${isMobile ? 'sticky bottom-0 bg-white' : ''}`}>
                  <div className="flex items-end gap-2">
                    {!isMobile && (
                      <>
                        <button
                          className="p-2 hover:bg-gray-100 rounded transition-colors"
                          style={{ color: '#9D9D9D' }}
                        >
                          <Paperclip size={18} />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded transition-colors"
                          style={{ color: '#9D9D9D' }}
                        >
                          <Smile size={18} />
                        </button>
                      </>
                    )}
                    <input
                      type="text"
                      placeholder="Digite sua mensagem..."
                      className={`flex-1 px-3 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#E79824] ${
                        isMobile ? 'py-3' : 'py-2'
                      }`}
                      style={{ color: '#4E4D4D', minHeight: isMobile ? '44px' : 'auto' }}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageText.trim()}
                      className={`rounded-lg transition-colors disabled:opacity-50 ${
                        isMobile ? 'p-3' : 'p-2'
                      }`}
                      style={{ backgroundColor: '#E79824', color: '#FFFFFF', minWidth: isMobile ? '44px' : 'auto', minHeight: isMobile ? '44px' : 'auto' }}
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}