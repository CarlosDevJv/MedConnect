import { Navigate } from 'react-router';
import { useAuth } from '../auth/AuthContext';
import { Dashboard } from './Dashboard';

export function HomeIndex() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.userType === 'PACIENTE') return <Navigate to="/paciente/inicio" replace />;
  if (user.userType === 'MEDICO') return <Navigate to="/calendario/agendas" replace />;
  if (user.userType === 'SECRETARIA') return <Navigate to="/calendario/agendas" replace />;
  return <Dashboard />;
}

