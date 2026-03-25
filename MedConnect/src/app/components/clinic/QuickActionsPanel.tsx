import { UserPlus, Calendar, FileText, Activity } from 'lucide-react';

interface QuickAction {
  icon: React.ElementType;
  label: string;
  description: string;
  onClick: () => void;
  color: string;
}

interface QuickActionsPanelProps {
  onCadastrarPaciente?: () => void;
  onAgendarConsulta?: () => void;
  onAbrirProntuario?: () => void;
  onEmitirLaudo?: () => void;
}

export function QuickActionsPanel({
  onCadastrarPaciente,
  onAgendarConsulta,
  onAbrirProntuario,
  onEmitirLaudo,
}: QuickActionsPanelProps) {
  const actions: QuickAction[] = [
    {
      icon: UserPlus,
      label: 'Cadastrar Paciente',
      description: 'Novo cadastro',
      onClick: onCadastrarPaciente || (() => {}),
      color: '#E79824',
    },
    {
      icon: Calendar,
      label: 'Agendar Consulta',
      description: 'Nova agenda',
      onClick: onAgendarConsulta || (() => {}),
      color: '#3B82F6',
    },
    {
      icon: FileText,
      label: 'Abrir Prontuário',
      description: 'Consultar histórico',
      onClick: onAbrirProntuario || (() => {}),
      color: '#10B981',
    },
    {
      icon: Activity,
      label: 'Emitir Laudo',
      description: 'Gerar documento',
      onClick: onEmitirLaudo || (() => {}),
      color: '#8B5CF6',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <button
            key={index}
            onClick={action.onClick}
            className="bg-white p-4 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all text-left group"
            style={{ boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)' }}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${action.color}15` }}
              >
                <Icon size={20} style={{ color: action.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold mb-0.5" style={{ color: '#4E4D4D' }}>
                  {action.label}
                </p>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  {action.description}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
