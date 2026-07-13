import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../services/auth';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore user from localStorage on page load
    const currentUser = auth.getCurrentUser();
    if (currentUser && auth.isAuthenticated()) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const result = await auth.login(email, password);
    setUser(result.user);
    // Sync a cookie so Astro middleware can also read auth state
    if (typeof document !== 'undefined') {
      const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = `auth_token=${auth.getToken()}; expires=${expires}; path=/`;
    }
    return result;
  };

  const register = async (name, email, password) => {
    const result = await auth.register(name, email, password);
    setUser(result.user);
    if (typeof document !== 'undefined') {
      const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = `auth_token=${auth.getToken()}; expires=${expires}; path=/`;
    }
    return result;
  };

  const logout = () => {
    auth.logout();
    setUser(null);
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
