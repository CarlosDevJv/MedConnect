import { Outlet } from "react-router";
import { useState } from "react";
import { ClinicSidebar } from "./ClinicSidebar";
import { TopNavBar } from "./TopNavBar";
import { SupportWidget } from "./SupportWidget";
import { useBreakpoint } from "../../hooks/useBreakpoint";

export function Layout() {
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true); // Inicia fechada
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const breakpoint = useBreakpoint();

  const handleMenuToggle = () => {
    if (breakpoint === 'mobile') {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FCFCFC' }}>
      <ClinicSidebar 
        onSupportClick={() => setIsSupportOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
        breakpoint={breakpoint}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavBar 
          onMenuToggle={handleMenuToggle}
          isMenuCollapsed={isSidebarCollapsed}
          breakpoint={breakpoint}
        />
        <Outlet />
      </div>
      <SupportWidget isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
}