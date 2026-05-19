'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/uiStore';
import { useAgentStore } from '@/store/agentStore';
import { useIncidentStore } from '@/store/incidentStore';
import { X, Shield, Activity, BarChart2 } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const mockSparklineData = [
  { name: 'D1', val: 94 },
  { name: 'D2', val: 95 },
  { name: 'D3', val: 94.2 },
  { name: 'D4', val: 97 },
  { name: 'D5', val: 96 },
  { name: 'D6', val: 98 },
  { name: 'D7', val: 94.7 },
];

export const AgentDrawer: React.FC = () => {
  const { isAgentDrawerOpen, selectedAgentId, closeAgentDrawer } = useUIStore();
  const { agents } = useAgentStore();
  const { activityLog } = useIncidentStore();

  const agent = agents.find(a => a.id === selectedAgentId);
  if (!agent) return null;

  // Filter logs handled by this agent
  const agentLogs = activityLog.filter(log => log.agentId === agent.id);

  return (
    <AnimatePresence>
      {isAgentDrawerOpen && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 360, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-obsidian border-l border-smoke flex flex-col flex-shrink-0 select-none overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 border-b border-smoke flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield size={16} style={{ color: agent.color }} />
              <span className="font-display text-lg text-bone tracking-wider mt-0.5">
                AGENT PROFILES
              </span>
            </div>
            <button onClick={closeAgentDrawer} className="text-ghost hover:text-bone transition-colors">
              <X size={16} />
            </button>
          </div>

          {/* Scrollable details */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
            
            {/* Roster detail */}
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display text-2xl text-bone tracking-widest">{agent.name.toUpperCase()}</span>
                <span className="font-condensed text-[10px] text-ghost">v1.0.0</span>
              </div>
              <p className="font-editorial italic text-[14px] text-fog">
                {agent.role}
              </p>
            </div>

            {/* Current task in detail */}
            <div className="bg-carbon border border-smoke p-3">
              <span className="font-condensed text-[9px] tracking-widest text-ghost uppercase block mb-1">CURRENT ACTIVE TASK</span>
              <p className="font-body text-xs text-bone">
                {agent.status === 'active' && agent.currentTask ? agent.currentTask : 'System baseline monitoring. Node in idle telemetry state.'}
              </p>
            </div>

            {/* Sparkline analytics */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BarChart2 size={14} className="text-ghost" />
                <span className="font-condensed text-[10px] tracking-widest text-ghost uppercase">30-Day Efficiency (Confidence)</span>
              </div>
              <div className="h-[120px] w-full border border-smoke bg-carbon/20 p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockSparklineData}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={agent.color} stopOpacity={0.2}/>
                        <stop offset="95%" stopColor={agent.color} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" hide />
                    <YAxis domain={[90, 100]} hide />
                    <Tooltip 
                      contentStyle={{ background: '#0C0C10', border: '1px solid #1E1E24', fontFamily: 'Courier New', fontSize: '9px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="val" 
                      stroke={agent.color} 
                      strokeWidth={1.5}
                      fillOpacity={1} 
                      fill="url(#colorVal)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Completed Tasks Log */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Activity size={14} className="text-ghost" />
                <span className="font-condensed text-[10px] tracking-widest text-ghost uppercase">COMPLETED IN SESSION</span>
              </div>
              <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto pr-1">
                {agentLogs.length === 0 ? (
                  <span className="font-condensed text-[10px] text-ghost italic">No telemetry logged in current session.</span>
                ) : (
                  agentLogs.map((log) => (
                    <div key={log.id} className="bg-carbon/50 border border-smoke/55 p-2 flex flex-col gap-1">
                      <span className="font-data text-[8px] text-ghost">{log.timestamp}</span>
                      <p className="font-editorial text-xs text-bone leading-relaxed">{log.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3 mt-auto border-t border-smoke pt-4">
              <div>
                <span className="font-condensed text-[8px] tracking-wider text-ghost uppercase block">Avg Confidence</span>
                <span className="font-display text-xl text-bone">95.4%</span>
              </div>
              <div>
                <span className="font-condensed text-[8px] tracking-wider text-ghost uppercase block">Tasks Handled</span>
                <span className="font-display text-xl text-bone">{agentLogs.length}</span>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default AgentDrawer;
