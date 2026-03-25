import { useState, useEffect } from 'react';
import { Headphones, X, ArrowLeft, Send, User, Bot, Minus, Maximize2 } from 'lucide-react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

type SupportView = 'options' | 'medi-chat' | 'human-chat';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isUser: boolean;
}

interface SupportWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportWidget({ isOpen, onClose }: SupportWidgetProps) {
  const [currentView, setCurrentView] = useState<SupportView>('options');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const breakpoint = useBreakpoint();

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      setIsMinimized(false);
    }
  }, [isOpen]);

  const handleSelectMedi = () => {
    setCurrentView('medi-chat');
    setMessages([
      {
        id: '1',
        text: 'Olá! Eu sou o Medi 🤖\nEstou disponível 24 horas para ajudar com dúvidas sobre o MediConnect.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isUser: false,
      },
    ]);
  };

  const handleSelectHuman = () => {
    setCurrentView('human-chat');
    setMessages([
      {
        id: '1',
        text: 'Olá! Seja bem-vindo ao suporte MediConnect. Como posso ajudá-lo hoje?',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isUser: false,
      },
    ]);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isUser: true,
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate response
    setTimeout(() => {
      const responseText = currentView === 'medi-chat'
        ? 'Obrigado pela sua pergunta! Como assistente virtual, posso ajudar com informações gerais sobre o sistema. Para questões específicas, recomendo o atendimento humano.'
        : 'Entendi sua solicitação. Vou verificar isso para você e retorno em instantes.';

      const response: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isUser: false,
      };
      setMessages(prev => [...prev, response]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleBack = () => {
    setCurrentView('options');
    setMessages([]);
    setInputText('');
  };

  const handleMinimize = () => {
    setIsMinimized(true);
  };

  const handleRestore = () => {
    setIsMinimized(false);
  };

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
      setCurrentView('options');
      setMessages([]);
      setInputText('');
    }, 200);
  };

  const isMobile = breakpoint === 'mobile';

  if (!isOpen) return null;

  // Minimized state - Hide on mobile
  if (isMinimized && !isMobile) {
    return (
      <div
        className="fixed bottom-6 bg-white rounded-lg shadow-2xl z-50 cursor-pointer"
        style={{ 
          width: '320px', 
          border: '1px solid #E5E5E5', 
          right: '24px',
          animation: isAnimating ? 'slideUp 0.3s ease-out' : undefined
        }}
        onClick={handleRestore}
      >
        <div
          className="flex items-center justify-between p-4 rounded-lg"
          style={{ backgroundColor: '#E79824' }}
        >
          <div className="flex items-center gap-2">
            <Headphones size={20} style={{ color: '#FFFFFF' }} />
            <div>
              <h3 className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>
                {currentView === 'options' && 'Suporte MediConnect'}
                {currentView === 'medi-chat' && 'Medi — Assistente Virtual'}
                {currentView === 'human-chat' && 'Atendimento MediConnect'}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRestore();
              }}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <Maximize2 size={18} style={{ color: '#FFFFFF' }} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <X size={18} style={{ color: '#FFFFFF' }} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      
      {/* Mobile: Full screen modal with backdrop */}
      {isMobile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={handleClose} />
      )}
      
      <div
        className={`fixed bg-white shadow-2xl z-50 flex flex-col ${
          isMobile 
            ? 'inset-0' 
            : 'bottom-6 rounded-lg'
        }`}
        style={isMobile ? {} : { 
          width: '320px', 
          height: '500px', 
          border: '1px solid #E5E5E5', 
          right: '24px',
          animation: isAnimating ? 'slideUp 0.3s ease-out' : undefined
        }}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-4 shrink-0 ${isMobile ? '' : 'rounded-t-lg'}`}
          style={{ backgroundColor: '#E79824' }}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {currentView !== 'options' && (
              <button
                onClick={handleBack}
                className={`hover:bg-white/20 rounded transition-colors shrink-0 ${isMobile ? 'p-2 min-w-[44px] min-h-[44px]' : 'p-1'}`}
              >
                <ArrowLeft size={18} style={{ color: '#FFFFFF' }} />
              </button>
            )}
            <Headphones size={20} style={{ color: '#FFFFFF' }} className="shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm font-semibold truncate" style={{ color: '#FFFFFF' }}>
                {currentView === 'options' && 'Suporte MediConnect'}
                {currentView === 'medi-chat' && 'Medi — Assistente Virtual'}
                {currentView === 'human-chat' && 'Atendimento MediConnect'}
              </h3>
              {currentView === 'options' && (
                <p className="text-xs truncate" style={{ color: '#FFFFFF', opacity: 0.9 }}>
                  Escolha uma forma de atendimento
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {!isMobile && (
              <button
                onClick={handleMinimize}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                title="Minimizar"
              >
                <Minus size={18} style={{ color: '#FFFFFF' }} />
              </button>
            )}
            <button
              onClick={handleClose}
              className={`hover:bg-white/20 rounded transition-colors ${isMobile ? 'p-2 min-w-[44px] min-h-[44px]' : 'p-1'}`}
              title="Fechar"
            >
              <X size={18} style={{ color: '#FFFFFF' }} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col min-h-0">
          {currentView === 'options' ? (
            <div className="overflow-y-auto p-4 space-y-3 chat-scrollbar">
              {/* Human Support Option */}
              <div
                className="p-4 rounded-lg border border-gray-200 hover:border-[#E79824] transition-all cursor-pointer"
                style={{ backgroundColor: '#FCFCFC' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg shrink-0" style={{ backgroundColor: '#FEF3E7' }}>
                    <User size={20} style={{ color: '#E79824' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                      Atendimento humano
                    </h4>
                    <p className="text-xs mb-2" style={{ color: '#9D9D9D' }}>
                      Atendimento humanizado
                    </p>
                    <div className="text-xs space-y-1" style={{ color: '#4E4D4D' }}>
                      <div>
                        <span className="font-medium">Segunda a Sexta</span>
                        <br />
                        <span style={{ color: '#9D9D9D' }}>08h - 18h</span>
                      </div>
                      <div>
                        <span className="font-medium">Sábado</span>
                        <br />
                        <span style={{ color: '#9D9D9D' }}>08h - 13h</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSelectHuman}
                  className={`w-full rounded-lg text-sm font-medium transition-colors hover:opacity-90 ${
                    isMobile ? 'py-3' : 'py-2 px-4'
                  }`}
                  style={{ backgroundColor: '#E79824', color: '#FFFFFF', minHeight: isMobile ? '44px' : 'auto' }}
                >
                  Iniciar atendimento
                </button>
              </div>

              {/* AI Support Option */}
              <div
                className="p-4 rounded-lg border border-gray-200 hover:border-[#E79824] transition-all cursor-pointer"
                style={{ backgroundColor: '#FCFCFC' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg shrink-0" style={{ backgroundColor: '#EFF6FF' }}>
                    <Bot size={20} style={{ color: '#3B82F6' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#4E4D4D' }}>
                      Atendimento 24h com IA
                    </h4>
                    <p className="text-xs" style={{ color: '#9D9D9D', lineHeight: '1.4' }}>
                      Converse com nosso assistente virtual Medi para tirar dúvidas rápidas sobre o sistema.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleSelectMedi}
                  className={`w-full rounded-lg text-sm font-medium transition-colors hover:opacity-90 ${
                    isMobile ? 'py-3' : 'py-2 px-4'
                  }`}
                  style={{ backgroundColor: '#3B82F6', color: '#FFFFFF', minHeight: isMobile ? '44px' : 'auto' }}
                >
                  Falar com Medi
                </button>
              </div>

              {/* Info */}
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
                <p className="text-xs" style={{ color: '#E79824', lineHeight: '1.4' }}>
                  💡 Dica: Para questões urgentes, utilize o atendimento humano durante o horário comercial.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-scrollbar min-h-0" style={{ backgroundColor: '#FCFCFC' }}>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] flex flex-col ${message.isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className="px-3 py-2 rounded-lg"
                        style={
                          message.isUser
                            ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                            : { backgroundColor: '#F5F5F5', color: '#4E4D4D' }
                        }
                      >
                        <p className="text-xs whitespace-pre-wrap" style={{ lineHeight: '1.5' }}>
                          {message.text}
                        </p>
                      </div>
                      <p className="text-xs mt-1 px-1" style={{ color: '#9D9D9D' }}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className={`p-3 border-t border-gray-200 shrink-0 ${isMobile ? 'sticky bottom-0 bg-white' : ''}`}>
                <div className="flex items-end gap-2">
                  <input
                    type="text"
                    placeholder="Digite sua pergunta..."
                    className={`flex-1 px-3 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#E79824] ${
                      isMobile ? 'py-3' : 'py-2'
                    }`}
                    style={{ color: '#4E4D4D', minHeight: isMobile ? '44px' : 'auto' }}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    className={`rounded-lg transition-colors disabled:opacity-50 shrink-0 ${
                      isMobile ? 'p-3' : 'p-2'
                    }`}
                    style={{ backgroundColor: '#E79824', color: '#FFFFFF', minWidth: isMobile ? '44px' : 'auto', minHeight: isMobile ? '44px' : 'auto' }}
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}