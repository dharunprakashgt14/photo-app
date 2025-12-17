import { createContext, useEffect, useMemo, useState } from 'react';
import api from '../lib/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('snapvault_token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('snapvault_token');
    if (stored) {
      setToken(stored);
    }
    setLoading(false);
  }, []);

  const login = async (payload) => {
    const { data } = await api.post('/api/auth/login', payload);
    if (data?.token) {
      localStorage.setItem('snapvault_token', data.token);
      setToken(data.token);
      setUser(data.user || null);
    }
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post('/api/auth/register', payload);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('snapvault_token');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
      loading
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


