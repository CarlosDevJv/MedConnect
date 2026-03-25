import { useState } from 'react';
import { ClinicSelect } from './ClinicSelect';
import { FileText } from 'lucide-react';

interface MessageComposerProps {
  onSelectTemplate?: (template: string) => void;
}

const templates = [
  {
    id: 'lembrete',
    name: 'Lembrete de Consulta',
    content: 'Olá! Lembramos que você tem uma consulta agendada para [DATA] às [HORA] com [MÉDICO]. Confirme sua presença respondendo esta mensagem.',
  },
  {
    id: 'confirmacao',
    name: 'Confirmação de Agendamento',
    content: 'Sua consulta foi agendada com sucesso! Data: [DATA], Horário: [HORA], Médico: [MÉDICO]. Em caso de dúvidas, entre em contato conosco.',
  },
  {
    id: 'resultado',
    name: 'Resultado de Exame Disponível',
    content: 'Olá! Informamos que o resultado do seu exame [TIPO_EXAME] já está disponível. Por favor, agende um horário para retirar ou consultar com seu médico.',
  },
];

export function MessageComposer({ onSelectTemplate }: MessageComposerProps) {
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const templateId = e.target.value;
    setSelectedTemplate(templateId);
    
    const template = templates.find(t => t.id === templateId);
    if (template) {
      onSelectTemplate?.(template.content);
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg" style={{ backgroundColor: '#F0F9FF' }}>
        <div className="flex items-start gap-3">
          <FileText size={20} style={{ color: '#3B82F6' }} />
          <div>
            <p className="text-sm font-medium mb-1" style={{ color: '#3B82F6' }}>
              Modelos Rápidos
            </p>
            <p className="text-xs" style={{ color: '#3B82F6', lineHeight: '1.5' }}>
              Selecione um modelo para preencher automaticamente a mensagem
            </p>
          </div>
        </div>
      </div>

      <ClinicSelect
        label="Selecionar Modelo"
        options={[
          { value: '', label: 'Selecione um modelo...' },
          ...templates.map(t => ({ value: t.id, label: t.name })),
        ]}
        value={selectedTemplate}
        onChange={handleTemplateChange}
      />
    </div>
  );
}
