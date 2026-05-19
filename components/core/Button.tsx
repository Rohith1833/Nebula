import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'danger' | 'success' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  glow = true,
  ...props
}) => {
  const baseStyle = 'relative inline-flex items-center justify-center font-space rounded font-semibold tracking-wider transition-all duration-300 overflow-hidden border focus:outline-none focus:ring-1 focus:ring-ai-accent';
  
  const variants = {
    primary: 'bg-gradient-to-r from-sky-500/10 to-sky-600/20 text-sky-400 border-sky-500/40 hover:border-sky-400 hover:text-white shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_20px_rgba(14,165,233,0.25)]',
    ghost: 'bg-transparent text-slate-400 border-slate-700/60 hover:border-sky-500/40 hover:text-sky-400 hover:bg-sky-950/20',
    danger: 'bg-gradient-to-r from-rose-500/10 to-rose-600/20 text-rose-400 border-rose-500/40 hover:border-rose-400 hover:text-white shadow-[0_0_15px_rgba(236,72,153,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.25)]',
    success: 'bg-gradient-to-r from-emerald-500/10 to-emerald-600/20 text-emerald-400 border-emerald-500/40 hover:border-emerald-400 hover:text-white shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]',
    purple: 'bg-gradient-to-r from-violet-500/10 to-violet-600/20 text-violet-400 border-violet-500/40 hover:border-violet-400 hover:text-white shadow-[0_0_15px_rgba(139,92,246,0.1)] hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-7 py-3.5 gap-2.5',
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(props as any)}
    >
      {/* Laser line flare effect on hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] pointer-events-none" />
      {children}
    </motion.button>
  );
};
