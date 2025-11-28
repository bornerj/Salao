import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">{label}</label>}
      <input 
        className={`w-full bg-midnight-800 border border-gray-800 text-white px-4 py-3 rounded focus:outline-none focus:border-tiffany focus:ring-1 focus:ring-tiffany transition-colors placeholder-gray-600 ${className}`}
        {...props}
      />
    </div>
  );
};