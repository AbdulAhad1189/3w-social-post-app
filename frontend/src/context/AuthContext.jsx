import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const logout = () => { localStorage.removeItem('gather-token'); setUser(null); };
    window.addEventListener('gather:logout', logout);
    const token = localStorage.getItem('gather-token');
    if (!token) { setReady(true); return () => window.removeEventListener('gather:logout', logout); }
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => { localStorage.removeItem('gather-token'); setUser(null); }).finally(() => setReady(true));
    return () => window.removeEventListener('gather:logout', logout);
  }, []);
  const value = useMemo(() => ({ user, ready, signIn: (payload) => { localStorage.setItem('gather-token', payload.token); setUser(payload.user); }, signOut: () => { localStorage.removeItem('gather-token'); setUser(null); } }), [user, ready]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
