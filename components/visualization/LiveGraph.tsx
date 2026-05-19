import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface LiveGraphProps {
  data: Array<{ time: string; value: number }>;
  color?: string; // Hex
  gradientId?: string;
  label?: string;
}

export const LiveGraph: React.FC<LiveGraphProps> = ({
  data,
  color = '#0EA5E9',
  gradientId = 'glowGrad',
  label = 'CPU Network Activity',
}) => {
  return (
    <div className="w-full h-full min-h-[140px] flex flex-col justify-end">
      {label && (
        <span className="font-space text-[10px] font-bold text-ai-muted uppercase tracking-widest block mb-2 px-1">
          {label}
        </span>
      )}
      <div className="w-full h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={color} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(51, 65, 85, 0.15)" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#475569"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748B', fontSize: 9, fontFamily: 'Fira Code' }}
            />
            <YAxis
              stroke="#475569"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748B', fontSize: 9, fontFamily: 'Fira Code' }}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(30, 41, 59, 0.95)',
                border: '1px solid rgba(14, 165, 233, 0.4)',
                borderRadius: '4px',
                color: '#fff',
                fontSize: '10px',
                fontFamily: 'Fira Code',
                boxShadow: '0 0 10px rgba(14, 165, 233, 0.2)',
              }}
              labelClassName="font-space font-semibold text-slate-300"
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={1.5}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{ r: 4, stroke: '#0F172A', strokeWidth: 1.5, fill: color }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default LiveGraph;
