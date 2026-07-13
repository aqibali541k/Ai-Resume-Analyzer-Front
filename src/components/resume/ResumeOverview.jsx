import React, { useEffect, useState } from 'react';
import { FileSearch, TrendingUp, Award, Clock } from 'lucide-react';
import { resumeService } from '../../services/resume';

const StatCard = ({ icon, label, value, color }) => (
  <div className="rounded-2xl bg-white dark:bg-dark-800 border border-gray-100 dark:border-gray-800 p-6 flex items-center gap-5">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-2xl font-black text-gray-900 dark:text-white">{value}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  </div>
);

const ResumeOverview = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resumeService.getHistory()
      .then(setHistory)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalChecks = history.length;
  const avgScore = totalChecks
    ? Math.round(history.reduce((sum, h) => sum + (h.result?.matchScore ?? 0), 0) / totalChecks)
    : 0;
  const bestScore = totalChecks ? Math.max(...history.map(h => h.result?.matchScore ?? 0)) : 0;
  const lastCheck = totalChecks
    ? new Date(history[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : '—';

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-gray-100 dark:bg-dark-800" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<FileSearch className="w-6 h-6 text-blue-600 dark:text-blue-400" />}
          label="Total Analyses"
          value={totalChecks}
          color="bg-blue-50 dark:bg-blue-950/30"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />}
          label="Average Match Score"
          value={totalChecks ? `${avgScore}%` : '—'}
          color="bg-indigo-50 dark:bg-indigo-950/30"
        />
        <StatCard
          icon={<Award className="w-6 h-6 text-amber-600 dark:text-amber-400" />}
          label="Best Match Score"
          value={totalChecks ? `${bestScore}%` : '—'}
          color="bg-amber-50 dark:bg-amber-950/30"
        />
        <StatCard
          icon={<Clock className="w-6 h-6 text-green-600 dark:text-green-400" />}
          label="Last Analysis"
          value={lastCheck}
          color="bg-green-50 dark:bg-green-950/30"
        />
      </div>

      {/* Recent History Preview */}
      {history.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Analyses</h3>
            <a href="/dashboard/history" className="text-sm text-primary-600 dark:text-primary-400 font-semibold hover:underline">
              View All →
            </a>
          </div>
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-dark-900 border-b border-gray-100 dark:border-gray-800">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Job Title</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {history.slice(0, 5).map((item) => {
                  const score = item.result?.matchScore ?? 0;
                  const color = score >= 75 ? 'text-green-600 dark:text-green-400' : score >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400';
                  return (
                    <tr key={item._id} className="bg-white dark:bg-dark-800 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors">
                      <td className="px-5 py-3 text-gray-500 dark:text-gray-400">
                        {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-5 py-3 font-medium text-gray-900 dark:text-white">{item.jobTitle || 'Position'}</td>
                      <td className={`px-5 py-3 font-bold ${color}`}>{score}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeOverview;
