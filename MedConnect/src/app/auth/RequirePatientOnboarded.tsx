import React from 'react';
import { Navigate } from 'react-router';
import { useAuth } from './AuthContext';
import { getPatientProfile, isPatientProfileComplete } from '../profile/patientProfile';

export function RequirePatientOnboarded({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.userType !== 'PACIENTE') return <>{children}</>;

  const profile = getPatientProfile(user.email);
  if (!isPatientProfileComplete(profile)) {
    return <Navigate to="/cadastro-complementar" replace />;
  }

  return <>{children}</>;
}

