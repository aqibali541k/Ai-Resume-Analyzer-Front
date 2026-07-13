import React, { useEffect, useState, useRef } from 'react';
import { FileSearch, ExternalLink, Loader2, AlertCircle, Trash2, TriangleAlert } from 'lucide-react';
import { resumeService } from '../../services/resume';

const ScoreBadge = ({ score }) => {
  const color = score >= 75 ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400'
    : score >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
      : 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400';
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${color}`}>
      {score}%
    </span>
  );
};

/** Ant Design–style Popconfirm */
const Popconfirm = ({ title = 'Delete this analysis?', description = 'This action cannot be undone.', onConfirm, children }) => {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm();
    } finally {
      setDeleting(false);
      setOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)}>{children}</div>

      {open && (
        <div
          className="absolute right-0 bottom-full mb-2 z-50 animate-[popIn_0.15s_ease-out]"
          style={{ minWidth: '240px' }}
        >
          <div className="bg-white dark:bg-dark-800 rounded-lg shadow-lg shadow-black/10 dark:shadow-black/30 border border-gray-200 dark:border-gray-700 p-4">
            {/* Header */}
            <div className="flex items-start gap-2.5 mb-3">
              <TriangleAlert className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">{title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1 rounded-md text-xs font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={deleting}
                className="px-3 py-1 rounded-md text-xs font-medium text-white bg-red-500 hover:bg-red-600 disabled:opacity-60 transition-colors flex items-center gap-1.5"
              >
                {deleting && <Loader2 className="w-3 h-3 animate-spin" />}
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-end pr-3">
            <div className="w-2.5 h-2.5 bg-white dark:bg-dark-800 border-r border-b border-gray-200 dark:border-gray-700 rotate-45 -mt-[6px]" />
          </div>
        </div>
      )}
    </div>
  );
};

const HistoryTable = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    resumeService.getHistory()
      .then(setHistory)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-400">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
        <p className="text-sm">Loading your analysis history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <div>
          <p className="font-semibold">Could not load history</p>
          <p className="text-sm mt-0.5">{error}</p>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center">
          <FileSearch className="w-8 h-8 text-primary-400" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">No analyses yet</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Your resume analysis history will appear here after your first check.
          </p>
        </div>
        <a
          href="/dashboard/checker"
          className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700 transition-all"
        >
          Check My Resume
        </a>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-dark-900 border-b border-gray-100 dark:border-gray-800">
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Job Title</th>
            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Match Score</th>
            <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
          {history.map((item) => (
            <tr key={item._id} className="bg-white dark:bg-dark-800 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors">
              <td className="px-5 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {new Date(item.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              </td>
              <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                {item.jobTitle || 'Position'}
              </td>
              <td className="px-5 py-4">
                <ScoreBadge score={item.result?.matchScore ?? 0} />
              </td>
              <td className="px-5 py-4 text-right">
                <div className="inline-flex items-center gap-3">
                  <a
                    href={`/dashboard/checker?id=${item._id}`}
                    className="inline-flex items-center gap-1.5 text-primary-600 dark:text-primary-400 font-medium hover:underline text-xs"
                  >
                    View Details <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <Popconfirm
                    title="Delete this analysis?"
                    description="This action cannot be undone."
                    onConfirm={async () => {
                      try {
                        await resumeService.deleteHistory(item._id);
                        setHistory(prev => prev.filter(h => h._id !== item._id));
                      } catch (err) {
                        setError(err.message);
                      }
                    }}
                  >
                    <button
                      className="inline-flex items-center gap-1.5 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium text-xs transition-colors"
                      title="Delete analysis"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </Popconfirm>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryTable;
