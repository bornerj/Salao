import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded transition-all duration-300 font-sans font-medium tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-tiffany text-midnight-900 hover:bg-white hover:text-midnight-900 shadow-[0_0_15px_rgba(10,186,181,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] border border-transparent",
    outline: "bg-transparent border border-tiffany text-tiffany hover:bg-tiffany hover:text-midnight-900",
    ghost: "bg-transparent text-gray-400 hover:text-tiffany"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};