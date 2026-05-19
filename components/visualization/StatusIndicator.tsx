import React from 'react';

interface StatusIndicatorProps {
  status?: 'online' | 'warning' | 'error' | 'offline';
  label?: string;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status = 'online',
  label = 'All Swarm Systems Green',
  className = '',
}) => {
  const colors = {
    online: 'bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.7)]',
    warning: 'bg-[#7B2D7F] shadow-[0_0_10px_rgba(123,45,127,0.7)]',
    error: 'bg-[#6B3FA0] shadow-[0_0_10px_rgba(107,63,160,0.7)]',
    offline: 'bg-cosmic-dust shadow-none',
  };

  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <span className="relative flex h-2 w-2">
        {status !== 'offline' && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            status === 'online' ? 'bg-cosmic-gold' : status === 'warning' ? 'bg-cosmic-magenta' : 'bg-cosmic-violet'
          }`} />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${colors[status]}`} />
      </span>
      <span className="font-mono text-[9px] md:text-[10px] font-bold tracking-wider text-cosmic-silver uppercase">
        {label}
      </span>
    </div>
  );
};
export default StatusIndicator;
