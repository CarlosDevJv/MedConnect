import { Bell, HelpCircle, LogOut, User } from "lucide-react";
import { Breakpoint } from "../hooks/useBreakpoint";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate } from "react-router";

interface TopNavBarProps {
  onMenuToggle: () => void;
  isMenuCollapsed: boolean;
  breakpoint: Breakpoint;
}

export function TopNavBar({ onMenuToggle, isMenuCollapsed, breakpoint }: TopNavBarProps) {
  const isMobile = breakpoint === 'mobile';
  const isTablet = breakpoint === 'tablet';
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const roleLabel =
    user?.userType === 'PACIENTE'
      ? 'Paciente'
      : user?.userType === 'MEDICO'
        ? 'Médico'
        : user?.userType === 'SECRETARIA'
          ? 'Secretária'
          : user?.userType === 'GESTOR'
            ? 'Gestor'
            : '';

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-4 md:px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Left Side - Logo apenas */}
      <div className="flex items-center gap-3 md:gap-4">
        <h1 className="text-lg md:text-xl font-semibold" style={{ color: '#E79824' }}>
          MediConnect
        </h1>
      </div>

      {/* Right Side - User Profile + Icons */}
      <div className="flex items-center gap-2 md:gap-4">
        {!isMobile && (
          <>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <HelpCircle size={20} style={{ color: '#9D9D9D' }} />
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors relative">
              <Bell size={20} style={{ color: '#9D9D9D' }} />
              <span 
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: '#E79824' }}
              />
            </button>
          </>
        )}

        {user && (
          <button
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            title="Sair"
            onClick={() => {
              logout();
              navigate('/login', { replace: true });
            }}
          >
            <LogOut size={20} style={{ color: '#9D9D9D' }} />
          </button>
        )}
        
        {/* User Profile - Compact on mobile */}
        <div className={`flex items-center gap-2 md:gap-3 ${!isMobile ? 'pl-3 border-l border-gray-200' : ''}`}>
          {!isMobile && (
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium" style={{ color: '#4E4D4D' }}>
                {user?.fullName ?? '—'}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                {roleLabel}
              </p>
            </div>
          )}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E79824' }}>
            <User size={isMobile ? 18 : 20} style={{ color: '#FFFFFF' }} />
          </div>
        </div>
      </div>
    </header>
  );
}