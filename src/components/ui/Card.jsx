import React from 'react';

const Card = ({ children, className = '', title, action }) => {
  return (
    <div className={`bg-white dark:bg-dark-800 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden ${className}`}>
      {(title || action) && (
        <div className="px-6 py-5 border-b border-gray-150 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-dark-800/50">
          {title && <h3 className="font-bold text-lg text-gray-900 dark:text-white">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;
