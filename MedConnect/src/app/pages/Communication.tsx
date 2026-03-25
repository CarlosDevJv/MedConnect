import { useState } from 'react';
import { Plus, Send } from 'lucide-react';
import { ClinicButton } from '../components/clinic/ClinicButton';
import { ClinicModal } from '../components/clinic/ClinicModal';
import { ClinicSelect } from '../components/clinic/ClinicSelect';
import { MessageTable } from '../components/clinic/MessageTable';
import { MessageComposer } from '../components/clinic/MessageComposer';

interface Message {
  id: string;
  paciente: string;
  tipo: 'sms' | 'whatsapp' | 'email';
  conteudo: string;
  dataEnvio: string;
  status: 'enviado' | 'pendente' | 'falhou';
}

const mockMessages: Message[] = [
  {
    id: '1',
    paciente: 'Maria Aparecida Santos',
    tipo: 'whatsapp',
    conteudo: 'Olá! Lembramos que você tem uma consulta agendada para amanhã às 14:00 com Dr. João Silva.',
    dataEnvio: '13/03/2026 - 09:30',
    status: 'enviado',
  },
  {
    id: '2',
    paciente: 'Carlos Eduardo Oliveira',
    tipo: 'email',
    conteudo: 'Sua consulta foi agendada com sucesso! Data: 15/03/2026, Horário: 10:00, Médico: Dra. Ana Paula Costa.',
    dataEnvio: '13/03/2026 - 08:15',
    status: 'enviado',
  },
  {
    id: '3',
    paciente: 'Fernanda Silva Rodrigues',
    tipo: 'sms',
    conteudo: 'Resultado do seu exame de sangue já está disponível. Agende um horário para consultar com seu médico.',
    dataEnvio: '12/03/2026 - 16:45',
    status: 'enviado',
  },
  {
    id: '4',
    paciente: 'Roberto Alves Pereira',
    tipo: 'whatsapp',
    conteudo: 'Confirmação: Consulta agendada para 14/03/2026 às 09:00 com Dr. Pedro Henrique.',
    dataEnvio: '11/03/2026 - 14:20',
    status: 'enviado',
  },
  {
    id: '5',
    paciente: 'Ana Clara Mendes',
    tipo: 'email',
    conteudo: 'Lembrete: Sua consulta é amanhã às 15:30. Por favor, confirme sua presença.',
    dataEnvio: '10/03/2026 - 10:00',
    status: 'pendente',
  },
];

export function Communication() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [isNewMessageModalOpen, setIsNewMessageModalOpen] = useState(false);

  // Form state
  const [selectedPatient, setSelectedPatient] = useState('');
  const [messageType, setMessageType] = useState('');
  const [messageContent, setMessageContent] = useState('');

  const handleTemplateSelect = (content: string) => {
    setMessageContent(content);
  };

  const handleSendMessage = () => {
    if (!selectedPatient || !messageType || !messageContent) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      paciente: selectedPatient,
      tipo: messageType as Message['tipo'],
      conteudo: messageContent,
      dataEnvio: new Date().toLocaleString('pt-BR'),
      status: 'enviado',
    };

    setMessages([newMessage, ...messages]);
    setIsNewMessageModalOpen(false);
    setSelectedPatient('');
    setMessageType('');
    setMessageContent('');

    alert('Mensagem enviada com sucesso!');
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-1" style={{ color: '#4E4D4D' }}>
              Comunicação com Pedidos
            </h1>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              Gerencie mensagens e comunicações com pedidos
            </p>
          </div>
          <ClinicButton
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={() => setIsNewMessageModalOpen(true)}
          >
            Nova Mensagem
          </ClinicButton>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
            <p className="text-sm font-medium mb-1" style={{ color: '#9D9D9D' }}>
              Mensagens Enviadas
            </p>
            <p className="text-2xl font-bold" style={{ color: '#10B981' }}>
              {messages.filter(m => m.status === 'enviado').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
            <p className="text-sm font-medium mb-1" style={{ color: '#9D9D9D' }}>
              Mensagens Pendentes
            </p>
            <p className="text-2xl font-bold" style={{ color: '#E79824' }}>
              {messages.filter(m => m.status === 'pendente').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
            <p className="text-sm font-medium mb-1" style={{ color: '#9D9D9D' }}>
              Total de Mensagens
            </p>
            <p className="text-2xl font-bold" style={{ color: '#3B82F6' }}>
              {messages.length}
            </p>
          </div>
        </div>

        {/* Messages Table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
              Histórico de Mensagens
            </h2>
            <p className="text-sm" style={{ color: '#9D9D9D' }}>
              {messages.length} mensagem(ns) registrada(s)
            </p>
          </div>
          <MessageTable messages={messages} />
        </div>
      </div>

      {/* New Message Modal */}
      <ClinicModal
        isOpen={isNewMessageModalOpen}
        onClose={() => {
          setIsNewMessageModalOpen(false);
          setSelectedPatient('');
          setMessageType('');
          setMessageContent('');
        }}
        title="Nova Mensagem"
        size="lg"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsNewMessageModalOpen(false);
                setSelectedPatient('');
                setMessageType('');
                setMessageContent('');
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton
              variant="primary"
              icon={<Send size={18} />}
              onClick={handleSendMessage}
            >
              Enviar Mensagem
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          {/* Quick Templates */}
          <MessageComposer onSelectTemplate={handleTemplateSelect} />

          {/* Patient Selection */}
          <ClinicSelect
            label="Selecionar Paciente *"
            options={[
              { value: '', label: 'Selecione um paciente...' },
              { value: 'Maria Aparecida Santos', label: 'Maria Aparecida Santos' },
              { value: 'Carlos Eduardo Oliveira', label: 'Carlos Eduardo Oliveira' },
              { value: 'Fernanda Silva Rodrigues', label: 'Fernanda Silva Rodrigues' },
              { value: 'Roberto Alves Pereira', label: 'Roberto Alves Pereira' },
              { value: 'Ana Clara Mendes', label: 'Ana Clara Mendes' },
            ]}
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
          />

          {/* Message Type */}
          <ClinicSelect
            label="Tipo de Mensagem *"
            options={[
              { value: '', label: 'Selecione o tipo...' },
              { value: 'sms', label: 'SMS' },
              { value: 'whatsapp', label: 'WhatsApp' },
              { value: 'email', label: 'E-mail' },
            ]}
            value={messageType}
            onChange={(e) => setMessageType(e.target.value)}
          />

          {/* Message Content */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Mensagem *
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={6}
              placeholder="Digite a mensagem que será enviada ao paciente..."
              style={{ color: '#4E4D4D' }}
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
            />
            <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
              {messageContent.length} caracteres
            </p>
          </div>

          {/* Info Note */}
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
            <p className="text-xs" style={{ color: '#E79824', lineHeight: '1.5' }}>
              ⚠️ Certifique-se de que os dados de contato do paciente estão corretos antes de enviar.
            </p>
          </div>
        </div>
      </ClinicModal>
    </main>
  );
}