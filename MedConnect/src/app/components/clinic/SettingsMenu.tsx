import { Building, Users, Clock, FileText, Plug } from 'lucide-react';

interface SettingsMenuProps {
  activeSection: string;
  onSelectSection: (section: string) => void;
}

const menuItems = [
  { id: 'clinica', label: 'Perfil da Clínica', icon: Building },
  { id: 'usuarios', label: 'Usuários e Permissões', icon: Users },
  { id: 'horarios', label: 'Horários de Atendimento', icon: Clock },
  { id: 'consultas', label: 'Tipos de Consulta', icon: FileText },
  { id: 'integracoes', label: 'Integrações', icon: Plug },
];

export function SettingsMenu({ activeSection, onSelectSection }: SettingsMenuProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-4" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
      <h3 className="text-sm font-semibold mb-4 px-2" style={{ color: '#4E4D4D' }}>
        Configurações
      </h3>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left ${
                isActive ? '' : 'hover:bg-gray-50'
              }`}
              style={
                isActive
                  ? { backgroundColor: '#FEF3E7', color: '#E79824' }
                  : { color: '#4E4D4D' }
              }
            >
              <Icon size={18} />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
