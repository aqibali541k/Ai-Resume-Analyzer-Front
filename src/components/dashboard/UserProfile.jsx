import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Shield } from 'lucide-react';
import { auth } from '../../services/auth';

const UserProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = auth.getCurrentUser();
    if (currentUser) setUser(currentUser);
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <p>Loading profile…</p>
      </div>
    );
  }

  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Profile Card */}
      <div className="lg:col-span-2 space-y-6">
        {/* Avatar + Name Banner */}
        <div className="rounded-2xl bg-linear-to-br from-primary-600 to-indigo-700 p-8 flex items-center gap-6">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ffffff&color=2563eb&bold=true&size=96`}
            alt="Avatar"
            className="w-20 h-20 rounded-full border-4 border-white/30 shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-black text-white">{user.name}</h2>
            <p className="text-primary-100 mt-1">{user.email}</p>
          </div>
        </div>

        {/* Info Fields */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 space-y-5">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">Account Information</h3>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-900">
            <User className="w-5 h-5 text-primary-500 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Full Name</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">{user.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-900">
            <Mail className="w-5 h-5 text-primary-500 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Email Address</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-900">
            <Calendar className="w-5 h-5 text-primary-500 shrink-0" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Member Since</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">{joinDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Security Info */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-dark-800 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Security</h3>
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white">JWT Authentication</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Your session is secured with a signed JWT token (7-day expiry).
              </p>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
            <button
              onClick={() => {
                auth.logout();
                window.location.href = '/login';
              }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-red-600 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
