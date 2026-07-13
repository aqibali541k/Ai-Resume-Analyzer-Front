import React, { useState, useEffect } from 'react';
import { Bell, Search, Sun, Moon } from 'lucide-react';
import { auth } from '../../services/auth';

const Topbar = () => {
  const [user, setUser] = useState({ name: 'User', email: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const currentUser = auth.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const toggleDarkMode = () => {
    if (typeof document === 'undefined') return;
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('dark-mode', isDark ? 'true' : 'false');
  };

  return (
    <header className="h-16 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 shrink-0 relative z-20">
      {/* Search Input */}
      <div className="hidden sm:flex items-center gap-2.5 bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3.5 py-1.5 max-w-sm w-full transition-all focus-within:ring-2 focus-within:ring-primary-500/25">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Quick search..."
          className="bg-transparent border-none outline-none text-xs w-full text-gray-700 dark:text-gray-300 placeholder-gray-400"
        />
      </div>
      <div className="sm:hidden w-8" /> {/* spacer for mobile sidebar toggle */}

      {/* Toolbar Options */}
      <div className="flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          title="Toggle dark mode"
          className="relative p-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-dark-700 text-gray-500 dark:text-gray-300 transition-colors"
        >
          <Sun className="w-4 h-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
          <Moon className="w-4 h-4 absolute top-2 left-2 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
        </button>

        {/* Notifications */}
        <button
          title="Notifications"
          className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-dark-700 text-gray-500 dark:text-gray-300 relative transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-700">
          <div className="hidden md:block text-right">
            <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-normal">{user.name}</h4>
            <p className="text-xs text-gray-400 dark:text-gray-500 leading-none mt-0.5">{user.email}</p>
          </div>
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563EB&color=fff&bold=true`}
            alt="Profile Avatar"
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700"
          />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
