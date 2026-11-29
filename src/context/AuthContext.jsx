import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { onUnauthorized } from '../services/apiClient';
import { DEMO_MODE } from '../config/env';

// The session itself is an HttpOnly cookie managed by the server. This context only holds
// the PUBLIC user object ({ id, name, email, role }) returned by GET /auth/me, in memory.
// The role here is for choosing which screens to show. The backend re-checks it on every request.

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.auth.me().then((u) => alive && setUser(u)).catch(() => alive && setUser(null)).finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  // any 401 from the real API signs the user out locally
  useEffect(() => onUnauthorized(() => setUser(null)), []);

  const login = useCallback(async (credentials, { admin = false } = {}) => {
    const u = await (admin ? api.auth.adminLogin(credentials) : api.auth.login(credentials));
    setUser(u);
    return u;
  }, []);

  const register = useCallback(async (payload) => {
    const u = await api.auth.register(payload);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(async () => {
    try { await api.auth.logout(); } finally { setUser(null); }
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout, isDemo: DEMO_MODE }), [user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};
