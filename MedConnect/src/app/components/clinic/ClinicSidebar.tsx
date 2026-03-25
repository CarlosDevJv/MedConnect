import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  ClipboardList, 
  MessageSquare, 
  DollarSign, 
  BarChart3, 
  Settings,
  Headphones,
  Menu,
  X,
  ChevronDown,
  UserCog,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import { Breakpoint } from "../hooks/useBreakpoint";

interface SubMenuItem {
  label: string;
  path: string;
}

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  path: string;
  action?: () => void;
  subItems?: SubMenuItem[];
}

interface ClinicSidebarProps {
  onSupportClick?: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
  breakpoint: Breakpoint;
}

const mainMenuItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Pedidos", path: "/pacientes" },
  { 
    icon: Calendar, 
    label: "Calendário", 
    path: "/calendario",
    subItems: [
      { label: "Agendas", path: "/calendario/agendas" },
      { label: "Agendamentos", path: "/calendario/agendamentos" },
      { label: "Novo Agendamento", path: "/calendario/novo-agendamento" },
    ]
  },
  { 
    icon: UserCog, 
    label: "Cadastros", 
    path: "/cadastros",
    subItems: [
      { label: "Profissional", path: "/cadastros/profissional" },
      { label: "Pacientes", path: "/cadastros/pacientes" },
    ]
  },
  { icon: FileText, label: "Prontuário", path: "/prontuario" },
  { icon: ClipboardList, label: "Laudos", path: "/laudos" },
  { icon: DollarSign, label: "Financeiro", path: "/financeiro" },
  { icon: BarChart3, label: "Relatórios", path: "/relatorios" },
  { icon: MessageSquare, label: "Chat Interno", path: "/chat-interno" },
];

export function ClinicSidebar({ 
  onSupportClick, 
  isCollapsed, 
  onToggleCollapse,
  isMobileOpen,
  onMobileClose,
  breakpoint
}: ClinicSidebarProps) {
  const location = useLocation();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = breakpoint === 'mobile';
  
  // Determine if sidebar should be expanded (manual expand or hover when collapsed)
  const shouldExpand = !isCollapsed || (isCollapsed && isHovered && !isMobile);

  // Auto-expand submenu if current route is a subitem
  useEffect(() => {
    mainMenuItems.forEach(item => {
      if (item.subItems) {
        const hasActiveSubItem = item.subItems.some(
          subItem => location.pathname === subItem.path
        );
        if (hasActiveSubItem) {
          setOpenSubmenu(item.path);
        }
      }
    });
  }, [location.pathname]);

  // Close mobile sidebar when route changes
  useEffect(() => {
    if (isMobile) {
      onMobileClose();
    }
  }, [location.pathname, isMobile]);

  const secondaryMenuItems: SidebarItem[] = [
    { icon: Headphones, label: "Falar com Suporte", path: "#", action: onSupportClick },
    { icon: Settings, label: "Configurações", path: "/configuracoes" },
  ];

  const toggleSubmenu = (itemPath: string) => {
    setOpenSubmenu(openSubmenu === itemPath ? null : itemPath);
  };

  // Mobile: Full-screen overlay
  if (isMobile) {
    return (
      <>
        {/* Overlay backdrop */}
        {isMobileOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onMobileClose}
          />
        )}
        
        {/* Sidebar drawer */}
        <aside 
          className={`fixed top-0 left-0 h-full bg-white z-50 transition-transform duration-300 ease-in-out ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ width: '280px' }}
        >
          {/* Header com botão hamburguer */}
          <div className="p-4 border-b border-gray-200 flex items-center">
            <button
              onClick={onMobileClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              style={{ color: '#4E4D4D' }}
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 overflow-y-auto" style={{ height: 'calc(100vh - 64px)' }}>
            <ul className="space-y-1">
              {mainMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                const hasActiveSubItem = item.subItems?.some(
                  subItem => location.pathname === subItem.path
                );
                const isSubmenuOpen = openSubmenu === item.path;
                
                return (
                  <li key={item.path}>
                    {/* Main Item */}
                    {item.subItems ? (
                      <button
                        onClick={() => toggleSubmenu(item.path)}
                        className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors ${
                          hasActiveSubItem || isActive
                            ? 'text-white'
                            : 'hover:bg-gray-50'
                        }`}
                        style={
                          hasActiveSubItem || isActive
                            ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                            : { color: '#4E4D4D' }
                        }
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={20} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform ${
                            isSubmenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    ) : (
                      <Link
                        to={item.path}
                        className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'hover:bg-gray-50'
                        }`}
                        style={
                          isActive
                            ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                            : { color: '#4E4D4D' }
                        }
                      >
                        <Icon size={20} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    )}

                    {/* Submenu Items */}
                    {item.subItems && isSubmenuOpen && (
                      <div className="relative">
                        <div 
                          className="absolute left-0 top-0 bottom-0 w-0.5"
                          style={{ backgroundColor: '#E79824', marginLeft: '12px' }}
                        ></div>
                        
                        <ul className="mt-1 space-y-1 pl-8">
                          {item.subItems.map((subItem) => {
                            const isActiveSubItem = location.pathname === subItem.path;
                            
                            return (
                              <li key={subItem.path}>
                                <Link
                                  to={subItem.path}
                                  className="block py-2 px-3 text-sm transition-colors hover:bg-gray-50 rounded"
                                  style={{ 
                                    color: isActiveSubItem ? '#E79824' : '#4E4D4D',
                                    fontWeight: isActiveSubItem ? 600 : 400
                                  }}
                                >
                                  {subItem.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Divider */}
            <div className="my-4 border-t border-gray-200"></div>

            {/* Secondary Menu Items */}
            <ul className="space-y-1">
              {secondaryMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                if (item.action) {
                  return (
                    <li key={item.label}>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          item.action?.();
                          onMobileClose();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors hover:bg-gray-50"
                        style={{ color: '#4E4D4D' }}
                      >
                        <Icon size={20} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </button>
                    </li>
                  );
                }
                
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'hover:bg-gray-50'
                      }`}
                      style={
                        isActive
                          ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                          : { color: '#4E4D4D' }
                      }
                    >
                      <Icon size={20} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>
      </>
    );
  }
  
  // Desktop & Tablet: Regular sidebar
  return (
    <aside 
      className={`bg-white border-r border-gray-200 h-screen flex flex-col transition-all duration-300 ${
        shouldExpand ? 'w-64' : 'w-20'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Apenas Hamburger */}
      <div className="p-4 border-b border-gray-200 flex items-center">
        <button
          onClick={onToggleCollapse}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          style={{ color: '#4E4D4D' }}
          title={isCollapsed ? "Expandir menu" : "Recolher menu"}
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Main Navigation Menu */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {mainMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const hasActiveSubItem = item.subItems?.some(
              subItem => location.pathname === subItem.path
            );
            const isSubmenuOpen = openSubmenu === item.path;
            
            return (
              <li key={item.path}>
                {/* Main Item */}
                {item.subItems ? (
                  <button
                    onClick={() => toggleSubmenu(item.path)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                      hasActiveSubItem || isActive
                        ? 'text-white'
                        : 'hover:bg-gray-50'
                    }`}
                    style={
                      hasActiveSubItem || isActive
                        ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                        : { color: '#4E4D4D' }
                    }
                    title={shouldExpand ? undefined : item.label}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} />
                      {shouldExpand && <span className="text-sm">{item.label}</span>}
                    </div>
                    {shouldExpand && (
                      <ChevronDown 
                        size={16} 
                        className={`transition-transform ${
                          isSubmenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'hover:bg-gray-50'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                        : { color: '#4E4D4D' }
                    }
                    title={shouldExpand ? undefined : item.label}
                  >
                    <Icon size={20} />
                    {shouldExpand && <span className="text-sm">{item.label}</span>}
                  </Link>
                )}

                {/* Submenu Items */}
                {item.subItems && shouldExpand && isSubmenuOpen && (
                  <div className="relative">
                    {/* Vertical Orange Line */}
                    <div 
                      className="absolute left-0 top-0 bottom-0 w-0.5"
                      style={{ backgroundColor: '#E79824', marginLeft: '12px' }}
                    ></div>
                    
                    <ul className="mt-1 space-y-1 pl-8">
                      {item.subItems.map((subItem) => {
                        const isActiveSubItem = location.pathname === subItem.path;
                        
                        return (
                          <li key={subItem.path}>
                            <Link
                              to={subItem.path}
                              className="block py-2 px-3 text-sm transition-colors hover:bg-gray-50 rounded"
                              style={{ 
                                color: isActiveSubItem ? '#E79824' : '#4E4D4D',
                                fontWeight: isActiveSubItem ? 600 : 400
                              }}
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="my-4 border-t border-gray-200"></div>

        {/* Secondary Menu Items */}
        <ul className="space-y-1">
          {secondaryMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            // If item has an action, render as button instead of link
            if (item.action) {
              return (
                <li key={item.label}>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      item.action?.();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors hover:bg-gray-50"
                    style={{ color: '#4E4D4D' }}
                    title={shouldExpand ? undefined : item.label}
                  >
                    <Icon size={20} />
                    {shouldExpand && <span className="text-sm">{item.label}</span>}
                  </button>
                </li>
              );
            }
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'hover:bg-gray-50'
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: '#E79824', color: '#FFFFFF' }
                      : { color: '#4E4D4D' }
                  }
                  title={shouldExpand ? undefined : item.label}
                >
                  <Icon size={20} />
                  {shouldExpand && <span className="text-sm">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}