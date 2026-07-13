import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  TrendingUp, 
  ZapIcon, 
  Target,
  ChevronDown,
  ChevronUp 
} from 'lucide-react';

const ScoreGauge = ({ score }) => {
  const color = score >= 75 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';
  const textColor = score >= 75 ? 'text-green-500' : score >= 50 ? 'text-amber-500' : 'text-red-500';
  const label = score >= 75 ? 'Excellent Match' : score >= 50 ? 'Good Match' : 'Needs Work';
  
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={radius} strokeWidth="10" stroke="#e5e7eb" fill="none" className="dark:stroke-gray-700" />
          <circle
            cx="60" cy="60" r={radius} strokeWidth="10"
            stroke={color} fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-black ${textColor}`}>{score}</span>
          <span className="text-xs text-gray-400 font-medium">/ 100</span>
        </div>
      </div>
      <div className={`px-4 py-1.5 rounded-full text-sm font-bold ${
        score >= 75 ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400' :
        score >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' :
                     'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400'
      }`}>{label}</div>
    </div>
  );
};

const Pill = ({ text, variant }) => {
  const styles = {
    green: 'bg-green-100 text-green-700 border border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-900',
    red: 'bg-red-100 text-red-700 border border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-900',
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[variant]}`}>
      {text}
    </span>
  );
};

const Section = ({ icon, title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-dark-800 overflow-hidden">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
};

const AnalysisResult = ({ result, jobTitle }) => {
  if (!result) return null;

  const { matchScore, matchedKeywords = [], missingKeywords = [], strengths = [], improvements = [], atsTips = [], summary = '' } = result;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Score Hero Card */}
      <div className="rounded-2xl bg-linear-to-br from-gray-50 to-white dark:from-dark-800 dark:to-dark-900 border border-gray-100 dark:border-gray-800 p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <ScoreGauge score={matchScore} />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-1">
              Analysis Complete
            </h2>
            {jobTitle && (
              <p className="text-primary-600 dark:text-primary-400 font-semibold mb-3">for "{jobTitle}"</p>
            )}
            {summary && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{summary}</p>
            )}
          </div>
        </div>
      </div>

      {/* Keywords Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Matched */}
        <Section
          icon={<CheckCircle className="w-5 h-5 text-green-500" />}
          title={`Matched Keywords (${matchedKeywords.length})`}
        >
          <div className="flex flex-wrap gap-2">
            {matchedKeywords.length ? matchedKeywords.map((kw, i) => (
              <Pill key={i} text={kw} variant="green" />
            )) : <p className="text-sm text-gray-400">No keyword matches found.</p>}
          </div>
        </Section>

        {/* Missing */}
        <Section
          icon={<XCircle className="w-5 h-5 text-red-500" />}
          title={`Missing Keywords (${missingKeywords.length})`}
        >
          <div className="flex flex-wrap gap-2">
            {missingKeywords.length ? missingKeywords.map((kw, i) => (
              <Pill key={i} text={kw} variant="red" />
            )) : <p className="text-sm text-gray-400">No critical keywords missing — great!</p>}
          </div>
        </Section>
      </div>

      {/* Strengths */}
      {strengths.length > 0 && (
        <Section icon={<TrendingUp className="w-5 h-5 text-blue-500" />} title="Your Strengths">
          <ul className="space-y-2">
            {strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                {s}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Improvements */}
      {improvements.length > 0 && (
        <Section icon={<AlertTriangle className="w-5 h-5 text-amber-500" />} title="Suggested Improvements">
          <ul className="space-y-2">
            {improvements.map((imp, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {imp}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ATS Tips */}
      {atsTips.length > 0 && (
        <Section icon={<ZapIcon className="w-5 h-5 text-violet-500" />} title="ATS Optimization Tips">
          <ul className="space-y-2">
            {atsTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                <Target className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
};

export default AnalysisResult;
