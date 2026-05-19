import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple';
  className?: string;
  glow?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
  glow = true,
}) => {
  const styles = {
    default: 'bg-slate-800/60 text-slate-300 border-slate-700/60',
    success: 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30 hover:border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.05)]',
    warning: 'bg-amber-950/40 text-amber-400 border-amber-500/30 hover:border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.05)]',
    error: 'bg-rose-950/40 text-rose-400 border-rose-500/30 hover:border-rose-500/50 shadow-[0_0_10px_rgba(236,72,153,0.05)]',
    info: 'bg-sky-950/40 text-sky-400 border-sky-500/30 hover:border-sky-500/50 shadow-[0_0_10px_rgba(14,165,233,0.05)]',
    purple: 'bg-violet-950/40 text-violet-400 border-violet-500/30 hover:border-violet-500/50 shadow-[0_0_10px_rgba(139,92,246,0.05)]',
  };

  const dots = {
    default: 'bg-slate-400',
    success: 'bg-emerald-400 animate-pulse',
    warning: 'bg-amber-400 animate-pulse',
    error: 'bg-rose-400 animate-pulse',
    info: 'bg-sky-400 animate-pulse',
    purple: 'bg-violet-400 animate-pulse',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border font-mono tracking-wider transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {glow && (
        <span className={`w-1.5 h-1.5 rounded-full ${dots[variant]}`} />
      )}
      {children}
    </span>
  );
};
