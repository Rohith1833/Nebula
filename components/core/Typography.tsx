import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const H1: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <h1 style={style} className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider text-cosmic-white ${className}`}>
      {children}
    </h1>
  );
};

export const H2: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <h2 style={style} className={`font-accent text-xl md:text-2xl font-semibold tracking-wider text-cosmic-gold border-b border-cosmic-violet/20 pb-2 ${className}`}>
      {children}
    </h2>
  );
};

export const H3: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <h3 style={style} className={`font-heading text-base font-semibold tracking-normal text-cosmic-white ${className}`}>
      {children}
    </h3>
  );
};

export const Body: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <p style={style} className={`font-body text-xs md:text-sm text-cosmic-silver leading-relaxed ${className}`}>
      {children}
    </p>
  );
};

export const Muted: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <span style={style} className={`font-body text-[11px] md:text-xs text-cosmic-dust ${className}`}>
      {children}
    </span>
  );
};

export const Code: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <code style={style} className={`font-mono text-[11px] md:text-xs text-cosmic-silver bg-cosmic-purple/10 border border-cosmic-violet/20 rounded px-1.5 py-0.5 tracking-wider ${className}`}>
      {children}
    </code>
  );
};

export const Label: React.FC<TypographyProps> = ({ children, className = '', style }) => {
  return (
    <span style={style} className={`font-heading text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-cosmic-dust ${className}`}>
      {children}
    </span>
  );
};
