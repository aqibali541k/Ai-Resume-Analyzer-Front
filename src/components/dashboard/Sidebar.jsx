import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  FileSearch,
  History,
  Settings,
  User,
  LogOut,
  ChevronRight,
  Menu,
  BrainCircuit
} from 'lucide-react';
import { auth } from '../../services/auth';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard' },
    { name: 'Check Resume', icon: <FileSearch className="w-5 h-5" />, href: '/dashboard/checker' },
    { name: 'History', icon: <History className="w-5 h-5" />, href: '/dashboard/history' },
    { name: 'My Profile', icon: <User className="w-5 h-5" />, href: '/dashboard/profile' },
    { name: 'Settings', icon: <Settings className="w-5 h-5" />, href: '/dashboard/settings' },
  ];

  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  const handleLogout = () => {
    auth.logout();
    window.location.href = '/login';
  };

  const isActive = (path) => {
    return currentPath === path;
  };

  return (
    <>
      {/* Mobile Toggle Bar */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2.5 bg-white dark:bg-dark-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-200"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 md:relative
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-800 shrink-0">
          <a href="/dashboard" className={`flex items-center gap-2 transition-all ${collapsed ? 'scale-0 w-0 overflow-hidden' : 'scale-100'}`}>
            <BrainCircuit className="w-6 h-6 text-primary-600 dark:text-primary-400 shrink-0" />
            <span className="text-xl font-black text-transparent bg-clip-text bg-linear-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
              ResumeAI
            </span>
          </a>
          {collapsed && (
            <BrainCircuit className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto" />
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 text-gray-400 hover:text-gray-600 dark:hover:text-white"
          >
            <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const active = isActive(item.href);
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group
                  ${active
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/10'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700 hover:text-gray-900 dark:hover:text-white'
                  }
                `}
              >
                <div className={`shrink-0 transition-transform group-hover:scale-110 ${active ? 'text-white' : 'text-gray-400 dark:text-gray-400'}`}>
                  {item.icon}
                </div>
                <span className={`transition-opacity duration-300 whitespace-nowrap ${collapsed ? 'md:opacity-0 md:w-0 md:overflow-hidden' : 'opacity-100'}`}>
                  {item.name}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all group"
          >
            <LogOut className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            <span className={`whitespace-nowrap transition-opacity duration-300 ${collapsed ? 'md:opacity-0 md:w-0 md:overflow-hidden' : 'opacity-100'}`}>
              Sign Out
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-gray-900/40 dark:bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;
