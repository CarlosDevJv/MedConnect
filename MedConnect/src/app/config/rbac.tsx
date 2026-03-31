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
  UserCog,
  Image,
  CalendarDays,
  UserCircle,
  type LucideIcon,
} from 'lucide-react';
import type { UserType } from '../services/medconnectApi';

export type SidebarItem = {
  icon: LucideIcon;
  label: string;
  path: string;
  action?: () => void;
  subItems?: { label: string; path: string }[];
};

/** Menu clínico completo (filtrado por perfil). */
export const staffMainMenuItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Pedidos', path: '/pacientes' },
  {
    icon: Calendar,
    label: 'Calendário',
    path: '/calendario',
    subItems: [
      { label: 'Agendas', path: '/calendario/agendas' },
      { label: 'Agendamentos', path: '/calendario/agendamentos' },
      { label: 'Novo Agendamento', path: '/calendario/novo-agendamento' },
    ],
  },
  {
    icon: UserCog,
    label: 'Cadastros',
    path: '/cadastros',
    subItems: [
      { label: 'Profissional', path: '/cadastros/profissional' },
      { label: 'Pacientes', path: '/cadastros/pacientes' },
    ],
  },
  { icon: FileText, label: 'Prontuário', path: '/prontuario' },
  { icon: ClipboardList, label: 'Laudos', path: '/laudos' },
  { icon: DollarSign, label: 'Financeiro', path: '/financeiro' },
  { icon: BarChart3, label: 'Relatórios', path: '/relatorios' },
  { icon: MessageSquare, label: 'Comunicação', path: '/comunicacao' },
  { icon: MessageSquare, label: 'Chat Interno', path: '/chat-interno' },
];

export const staffSecondaryMenuItems: SidebarItem[] = [
  { icon: Headphones, label: 'Falar com Suporte', path: '#', action: undefined },
  { icon: Settings, label: 'Configurações', path: '/configuracoes' },
];

/** Área do paciente (RBAC doc §4 — menu simples). */
export const patientMainMenuItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: 'Início', path: '/paciente/inicio' },
  { icon: Image, label: 'Meus Exames', path: '/paciente/exames' },
  { icon: ClipboardList, label: 'Laudos', path: '/paciente/laudos' },
  { icon: CalendarDays, label: 'Consultas', path: '/paciente/consultas' },
  { icon: UserCircle, label: 'Meu Perfil', path: '/paciente/perfil' },
];

function canStaffAccessPath(role: Exclude<UserType, 'PACIENTE'>, path: string): boolean {
  if (role === 'GESTOR') return true;

  if (role === 'MEDICO') {
    const blocked = new Set([
      '/cadastros',
      '/financeiro',
      '/relatorios',
      '/comunicacao',
      '/configuracoes',
    ]);
    if (blocked.has(path)) return false;
    const exact = new Set(['/', '/pacientes', '/prontuario', '/laudos', '/chat-interno']);
    if (exact.has(path)) return true;
    return path.startsWith('/calendario');
  }

  if (role === 'SECRETARIA') {
    const blocked = new Set([
      '/prontuario',
      '/laudos',
      '/financeiro',
      '/relatorios',
      '/comunicacao',
      '/configuracoes',
    ]);
    if (blocked.has(path)) return false;
    if (path === '/cadastros/profissional') return false;
    const exact = new Set(['/', '/pacientes', '/chat-interno']);
    if (exact.has(path)) return true;
    if (path.startsWith('/calendario')) return true;
    if (path === '/cadastros/pacientes') return true;
    return false;
  }

  return false;
}

export function filterStaffMainMenu(role: Exclude<UserType, 'PACIENTE'>, items: SidebarItem[]): SidebarItem[] {
  return items
    .map((item) => {
      if (item.subItems?.length) {
        const subs = item.subItems.filter((s) => canStaffAccessPath(role, s.path));
        if (subs.length === 0) return null;
        return { ...item, subItems: subs };
      }
      return canStaffAccessPath(role, item.path) ? item : null;
    })
    .filter((x): x is SidebarItem => x !== null);
}

export function filterStaffSecondaryMenu(
  role: Exclude<UserType, 'PACIENTE'>,
  items: SidebarItem[],
  supportAction?: () => void
): SidebarItem[] {
  return items
    .map((item) => {
      if (item.path === '/configuracoes' && role !== 'GESTOR') return null;
      if (item.path === '#' && item.label === 'Falar com Suporte') {
        return { ...item, action: supportAction };
      }
      return item;
    })
    .filter((x): x is SidebarItem => x !== null);
}
