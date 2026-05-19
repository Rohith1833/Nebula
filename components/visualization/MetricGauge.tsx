import React from 'react';
import { motion } from 'framer-motion';

interface MetricGaugeProps {
  value: number; // 0 - 100
  label: string;
  subLabel?: string;
  color?: string; // Hex color
  glowColor?: string; // rgba
  size?: number;
  strokeWidth?: number;
}

export const MetricGauge: React.FC<MetricGaugeProps> = ({
  value,
  label,
  subLabel,
  color = '#0EA5E9',
  glowColor = 'rgba(14, 165, 233, 0.3)',
  size = 110,
  strokeWidth = 6,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center font-space">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Neon SVG Gauge */}
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Track Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(51, 65, 85, 0.2)"
            strokeWidth={strokeWidth}
          />
          {/* Glowing Animated Value Circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 4px ${glowColor})`,
            }}
          />
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-lg font-bold text-white tracking-tighter"
          >
            {value.toFixed(1)}%
          </motion.span>
          {subLabel && <span className="text-[9px] text-ai-muted uppercase font-sans mt-0.5">{subLabel}</span>}
        </div>
      </div>
      <span className="text-xs font-bold text-slate-300 uppercase tracking-widest mt-2">{label}</span>
    </div>
  );
};
export default MetricGauge;
