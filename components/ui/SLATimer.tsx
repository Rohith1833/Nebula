'use client';

import React, { useEffect, useState } from 'react';
import { useIncidentStore } from '@/store/incidentStore';

export const SLATimer: React.FC = () => {
  const { currentIncident, isSimulating } = useIncidentStore();
  const [secondsLeft, setSecondsLeft] = useState(30); // E.g., 30s limit to keep it fast and intense for demo

  useEffect(() => {
    if (!currentIncident || !isSimulating) {
      setSecondsLeft(30);
      return;
    }

    setSecondsLeft(30);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIncident, isSimulating]);

  if (!currentIncident) return null;

  const totalSLA = 30;
  const pct = (secondsLeft / totalSLA) * 100;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  let colorClass = 'text-fog';
  if (pct < 20) {
    colorClass = 'text-crimson animate-pulse';
  } else if (pct < 50) {
    colorClass = 'text-amber';
  }

  return (
    <span className="font-condensed text-[12px] text-fog flex items-center gap-1.5">
      SLA LIMIT: 
      <span className={`font-display text-[20px] tracking-widest font-mono ${colorClass}`}>
        {formatted}
      </span>
    </span>
  );
};
export default SLATimer;
