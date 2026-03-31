import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LoginResponse, UserType, medconnectApi } from '../services/medconnectApi';

export type AuthUser = {
  email: string;
  fullName: string;
  userType: UserType;
};

type AuthContextValue = {
  user: AuthUser | null;
  login: (email: string, userType: UserType) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'medconnect.auth.user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as AuthUser;
      if (parsed?.email && parsed?.userType) setUser(parsed);
    } catch {
      // ignore
    }
  }, []);

  const login = async (email: string, userType: UserType) => {
    const res: LoginResponse = await medconnectApi.auth.login({ email, userType });
    const next: AuthUser = { email: res.email, fullName: res.fullName, userType: res.userType };
    setUser(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo<AuthContextValue>(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

