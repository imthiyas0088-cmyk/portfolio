import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-95 shadow-lg shadow-primary/20 hover:shadow-primary/30 transform hover:-translate-y-0.5',
    secondary: 'bg-[#1E293B] hover:bg-[#2E3C51] text-text border border-white/5 hover:border-white/10 shadow-md',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white shadow-lg shadow-primary/5 hover:shadow-primary/20 transform hover:-translate-y-0.5',
    text: 'bg-transparent text-mutedText hover:text-text hover:underline px-0 py-0',
    glow: 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-95 shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)] transform hover:-translate-y-0.5 transition-all duration-300',
  };

  return (
    <motion.span whileTap={{ scale: 0.97 }} className="inline-block">
      <button
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    </motion.span>
  );
};
