import React from 'react';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  hoverable?: boolean;
  active?: boolean;
  activeColor?: string; // Hex color
  activeGlow?: string; // rgba glow color
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glass = true,
  hoverable = true,
  active = false,
  activeColor = '',
  activeGlow = '',
  ...props
}) => {
  const borderStyle = active && activeColor
    ? { borderColor: activeColor, boxShadow: `0 0 20px ${activeGlow || 'rgba(14, 165, 233, 0.2)'}` }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={borderStyle}
      className={`rounded border overflow-hidden transition-all duration-300 ${
        glass ? 'glass-panel' : 'bg-slate-900/80 border-slate-800'
      } ${
        hoverable ? 'glass-panel-hover cursor-pointer' : ''
      } ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
};

