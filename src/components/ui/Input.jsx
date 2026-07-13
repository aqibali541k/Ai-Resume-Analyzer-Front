import React from 'react';

const Input = ({ 
  label, 
  type = 'text', 
  id, 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  error = '',
  className = ''
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        id={id}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white dark:bg-dark-900 text-gray-900 dark:text-white outline-none transition-all focus:ring-2 focus:ring-primary-500 focus:border-transparent ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-700'}`}
      />
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
