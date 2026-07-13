import { API_BASE_URL } from '../utils/constants';
import { auth } from './auth';

const authFetch = async (url, options = {}) => {
  const token = auth.getToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (res.status === 401) {
    auth.logout();
    if (typeof window !== 'undefined') window.location.href = '/login';
    throw new Error('Session expired. Please log in again.');
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const resumeService = {
  /**
   * Analyze a resume against a job description.
   * @param {string} resumeText
   * @param {string} jobDescription
   * @param {string} jobTitle
   */
  check: (resumeText, jobDescription, jobTitle = 'Position') =>
    authFetch(`${API_BASE_URL}/resume/check`, {
      method: 'POST',
      body: JSON.stringify({ resumeText, jobDescription, jobTitle }),
    }),

  /**
   * Get the user's past resume checks.
   */
  getHistory: () => authFetch(`${API_BASE_URL}/resume/history`),

  /**
   * Get a single resume check result by ID.
   * @param {string} id
   */
  getCheckById: (id) => authFetch(`${API_BASE_URL}/resume/history/${id}`),

  /**
   * Delete a resume check by ID.
   * @param {string} id
   */
  deleteHistory: (id) => authFetch(`${API_BASE_URL}/resume/history/${id}`, { method: 'DELETE' }),
};
