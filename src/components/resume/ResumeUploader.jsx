import React, { useState, useRef, useCallback } from 'react';
import { Upload, FileText, X, ClipboardPaste } from 'lucide-react';

const ResumeUploader = ({ value, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [mode, setMode] = useState('paste'); // 'paste' or 'upload'
  const fileInputRef = useRef(null);

  const readFileAsText = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const handleFile = useCallback(async (file) => {
    if (!file) return;
    if (!file.name.match(/\.(txt|text|md)$/i) && file.type !== 'text/plain') {
      alert('For best results, please paste your resume text directly or upload a .txt file.\nPDF parsing is not supported — copy-paste your resume content instead.');
      return;
    }
    try {
      const text = await readFileAsText(file);
      setFileName(file.name);
      onChange(text);
      setMode('upload');
    } catch {
      alert('Could not read the file. Please paste your resume text instead.');
    }
  }, [onChange]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleClear = () => {
    onChange('');
    setFileName('');
    setMode('paste');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      {/* Mode Tabs */}
      <div className="flex gap-2">
        {['paste', 'upload'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === m
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
            }`}
          >
            {m === 'paste' ? <ClipboardPaste className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
            {m === 'paste' ? 'Paste Text' : 'Upload File'}
          </button>
        ))}
      </div>

      {mode === 'paste' ? (
        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={14}
            placeholder="Paste your full resume text here...

Include all sections: Work Experience, Education, Skills, Certifications, etc.
The more complete your resume text, the better the analysis."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-900 text-gray-900 dark:text-gray-100 text-sm leading-relaxed placeholder-gray-400 resize-none outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-mono"
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-400">
            {value.length.toLocaleString()} chars
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !fileName && fileInputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-4 p-10 rounded-xl border-2 border-dashed transition-all cursor-pointer min-h-[200px] ${
            isDragging
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20'
              : fileName
                ? 'border-green-400 bg-green-50 dark:bg-green-950/20 cursor-default'
                : 'border-gray-300 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-600 bg-gray-50 dark:bg-dark-900'
          }`}
        >
          {fileName ? (
            <>
              <FileText className="w-12 h-12 text-green-500" />
              <div className="text-center">
                <p className="font-semibold text-green-700 dark:text-green-400">{fileName}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{value.length.toLocaleString()} characters loaded</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); handleClear(); }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/40 text-sm font-medium transition-all"
              >
                <X className="w-4 h-4" /> Remove File
              </button>
            </>
          ) : (
            <>
              <Upload className={`w-12 h-12 ${isDragging ? 'text-primary-500' : 'text-gray-400'}`} />
              <div className="text-center">
                <p className="font-semibold text-gray-700 dark:text-gray-200">Drop your resume here</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">or click to browse — .txt files supported</p>
                <p className="text-xs text-gray-400 mt-2">For PDFs, copy-paste the text instead</p>
              </div>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.text,.md,text/plain"
            onChange={(e) => handleFile(e.target.files[0])}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;
