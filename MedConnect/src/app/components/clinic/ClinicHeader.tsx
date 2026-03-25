import { Search, Bell, Settings, LogOut } from 'lucide-react';

interface ClinicHeaderProps {
  userName?: string;
  userRole?: string;
}

export function ClinicHeader({ 
  userName = 'Dr. João Silva', 
  userRole = 'Médico Clínico Geral' 
}: ClinicHeaderProps) {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Date and Search */}
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs font-medium mb-0.5" style={{ color: '#9D9D9D' }}>
              Hoje é {currentDate}
            </p>
            <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
              Bem-vindo de volta, {userName.split(' ')[1]}
            </h2>
          </div>
        </div>

        {/* Right: Search, Notifications, User */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2" 
              style={{ color: '#9D9D9D' }} 
            />
            <input
              type="text"
              placeholder="Buscar paciente, prontuário..."
              className="w-80 pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E79824] focus:border-transparent"
              style={{ 
                color: '#4E4D4D',
                backgroundColor: '#FCFCFC'
              }}
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Bell size={20} style={{ color: '#9D9D9D' }} />
            <span 
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ backgroundColor: '#EF4444' }}
            />
          </button>

          {/* Settings */}
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Settings size={20} style={{ color: '#9D9D9D' }} />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                {userName}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                {userRole}
              </p>
            </div>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold"
              style={{ backgroundColor: '#FEF3E7', color: '#E79824' }}
            >
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
