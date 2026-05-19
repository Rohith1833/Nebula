import React from 'react';

interface PanelProps {
  children: React.ReactNode;
  title?: string;
  headerExtra?: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

export const Panel: React.FC<PanelProps> = ({
  children,
  title,
  headerExtra,
  className = '',
  contentClassName = '',
}) => {
  return (
    <div className={`flex flex-col h-full rounded border border-ai-border/40 bg-slate-950/40 backdrop-blur-md overflow-hidden ${className}`}>
      {title && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-ai-border/40 bg-slate-900/50 backdrop-blur-sm">
          <h3 className="font-space text-xs md:text-sm font-bold uppercase tracking-wider text-slate-200">
            {title}
          </h3>
          {headerExtra && <div className="flex items-center">{headerExtra}</div>}
        </div>
      )}
      <div className={`flex-1 p-4 overflow-y-auto ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};
