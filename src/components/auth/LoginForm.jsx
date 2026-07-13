import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { AuthProvider } from '../../context/AuthContext';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const LoginForm = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border border-gray-100 dark:border-gray-800 p-2">
      <div className="text-center pt-4 pb-6">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-linear-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400 mb-2">
          Sign In to ResumeAI
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Analyze your resume and land more interviews.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-xl flex items-start text-red-600 dark:text-red-400 gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <Input
            label="Email Address"
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="relative">
          <Input
            label="Password"
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center justify-between text-sm pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none text-gray-600 dark:text-gray-400">
            <input type="checkbox" className="rounded border-gray-300 dark:border-gray-700 text-primary-600 focus:ring-primary-500" />
            Remember me
          </label>
          <a href="#" className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400">
            Forgot password?
          </a>
        </div>

        <Button type="submit" variant="primary" className="w-full py-3 mt-4" disabled={loading}>
          {loading ? 'Logging in...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-600 dark:text-gray-400">
        Don't have an account?{' '}
        <a href="/register" className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400">
          Create account
        </a>
      </div>
    </Card>
  );
};

export default function WrappedLoginForm() {
  return (
    <AuthProvider>
      <LoginForm />
    </AuthProvider>
  );
}

