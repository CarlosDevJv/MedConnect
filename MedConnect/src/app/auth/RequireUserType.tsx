import React from 'react';
import { Navigate } from 'react-router';
import { UserType } from '../services/medconnectApi';
import { useAuth } from './AuthContext';

export function RequireUserType({
  allow,
  children,
}: {
  allow: UserType[];
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!allow.includes(user.userType)) {
    if (user.userType === 'PACIENTE') return <Navigate to="/paciente/inicio" replace />;
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

