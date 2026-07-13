import React, { useState, useEffect } from 'react';
import { Loader2, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import ResumeUploader from './ResumeUploader';
import JobDescInput from './JobDescInput';
import AnalysisResult from './AnalysisResult';
import { resumeService } from '../../services/resume';


const ResumeChecker = ({ initialId }) => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingExisting, setLoadingExisting] = useState(false);

  // If navigated with ?id=, load that existing result
  useEffect(() => {
    if (!initialId) return;
    setLoadingExisting(true);
    resumeService.getCheckById(initialId)
      .then(data => {
        setJobTitle(data.jobTitle || '');
        setResumeText(data.resumeText || '');
        setJobDescription(data.jobDescription || '');
        setResult(data.result);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoadingExisting(false));
  }, [initialId]);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setError('Please add your resume text before analyzing.');
      return;
    }
    if (!jobDescription.trim()) {
      setError('Please add the job description before analyzing.');
      return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const data = await resumeService.check(resumeText, jobDescription, jobTitle || 'Position');
      setResult(data.result);
      if (data.jobTitle) setJobTitle(data.jobTitle);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
    setResumeText('');
    setJobDescription('');
    setJobTitle('');
    // Remove the ?id= param from URL
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', '/dashboard/checker');
    }
  };

  if (loadingExisting) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-400">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
        <p className="text-sm">Loading analysis...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Error Banner */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {result ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Analysis Results</h2>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-600 text-sm font-medium transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              New Analysis
            </button>
          </div>
          <AnalysisResult result={result} jobTitle={jobTitle} />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Resume Panel */}
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">Your Resume</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Paste your full resume text or upload a .txt file</p>
            </div>
            <ResumeUploader value={resumeText} onChange={setResumeText} />
          </div>

          {/* Job Description Panel */}
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">Job Description</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Paste the full job posting you're applying to</p>
            </div>
            <JobDescInput
              jobTitle={jobTitle}
              onTitleChange={setJobTitle}
              value={jobDescription}
              onChange={setJobDescription}
            />
          </div>

          {/* Analyze Button (full width) */}
          <div className="xl:col-span-2">
            <button
              onClick={handleAnalyze}
              disabled={loading || !resumeText.trim() || !jobDescription.trim()}
              className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-primary-600 text-white font-bold text-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing with Gemini AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze Resume Match
                </>
              )}
            </button>
            {(!resumeText.trim() || !jobDescription.trim()) && (
              <p className="text-center text-xs text-gray-400 mt-2">
                Add both your resume and the job description to enable analysis.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeChecker;
