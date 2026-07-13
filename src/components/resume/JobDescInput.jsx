import React from 'react';
import { Briefcase } from 'lucide-react';

const EXAMPLE_PLACEHOLDER = `Paste the full job description here...

Example:
We are looking for a Senior React Developer with 4+ years of experience building scalable web applications. You will work closely with our product and design teams to deliver high-quality user interfaces.

Requirements:
- Strong proficiency in React, TypeScript, and modern JavaScript (ES6+)
- Experience with state management (Redux, Zustand, or Context API)
- Familiarity with REST APIs and GraphQL
- Experience with testing frameworks (Jest, React Testing Library)
- Knowledge of CI/CD pipelines and Git workflows

Nice to have:
- Experience with Next.js or Astro
- Familiarity with AWS or GCP`;

const JobDescInput = ({ jobTitle, onTitleChange, value, onChange }) => {
  return (
    <div className="space-y-3">
      {/* Job Title Input */}
      <div className="relative">
        <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={jobTitle}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Job title (e.g. Senior Frontend Developer)"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all placeholder-gray-400"
        />
      </div>

      {/* Job Description Textarea */}
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={14}
          placeholder={EXAMPLE_PLACEHOLDER}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 text-sm leading-relaxed placeholder-gray-400 resize-none outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
        />
        <div className="absolute bottom-3 right-3 text-xs text-gray-400">
          {value.length.toLocaleString()} chars
        </div>
      </div>
    </div>
  );
};

export default JobDescInput;
