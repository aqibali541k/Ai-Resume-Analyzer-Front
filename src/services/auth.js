import { API_BASE_URL } from '../utils/constants';

const getToken = () => {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem('resume_ai_token');
};

const setToken = (token) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem('resume_ai_token', token);
};

const setUser = (user) => {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem('resume_ai_user', JSON.stringify(user));
};

const clearAuth = () => {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem('resume_ai_token');
  localStorage.removeItem('resume_ai_user');
};

export const auth = {
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');

    setToken(data.token);
    setUser(data.user);
    return { success: true, user: data.user };
  },

  register: async (name, email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');

    setToken(data.token);
    setUser(data.user);
    return { success: true, user: data.user };
  },

  logout: () => {
    clearAuth();
    // Remove Astro middleware cookies too if present
    if (typeof document !== 'undefined') {
      document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = 'user_data=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    }
  },

  getCurrentUser: () => {
    if (typeof localStorage === 'undefined') return null;
    const userStr = localStorage.getItem('resume_ai_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  getToken: () => getToken(),

  isAuthenticated: () => !!getToken(),
};
