import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, ArrowLeft } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { ClinicButton } from './ClinicButton';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isSent: boolean;
  senderName?: string;
}

interface ChatWindowProps {
  userName: string;
  userRole: string;
  messages: Message[];
  onSendMessage: (message: string) => void;
  onBack?: () => void;
}

export function ChatWindow({ userName, userRole, messages, onSendMessage, onBack }: ChatWindowProps) {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (messageText.trim()) {
      onSendMessage(messageText);
      setMessageText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            style={{ color: '#E79824' }}
            title="Voltar"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <div>
          <h3 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
            {userName}
          </h3>
          <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
            {userRole}
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 chat-scrollbar" style={{ backgroundColor: '#FCFCFC' }}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
                Nenhuma mensagem ainda
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                Inicie a conversa enviando uma mensagem
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message.text}
                timestamp={message.timestamp}
                isSent={message.isSent}
                senderName={message.senderName}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Message Input Area */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-end gap-2">
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            style={{ color: '#9D9D9D' }}
            title="Anexar arquivo"
          >
            <Paperclip size={20} />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            style={{ color: '#9D9D9D' }}
            title="Emoji"
          >
            <Smile size={20} />
          </button>
          <div className="flex-1">
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm resize-none"
              rows={1}
              placeholder="Digite sua mensagem..."
              style={{ color: '#4E4D4D' }}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={handleKeyPress}
            />
          </div>
          <ClinicButton
            variant="primary"
            size="sm"
            icon={<Send size={18} />}
            onClick={handleSend}
            disabled={!messageText.trim()}
          >
            Enviar
          </ClinicButton>
        </div>
      </div>
    </div>
  );
}