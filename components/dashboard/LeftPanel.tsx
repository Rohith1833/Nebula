'use client';

import React from 'react';
import { useMetricsStore } from '@/store/metricsStore';
import { useAgentStore } from '@/store/agentStore';
import { useIncidentStore } from '@/store/incidentStore';
import { useUIStore } from '@/store/uiStore';

export const LeftPanel: React.FC = () => {
  const { cpu, memory, network, totalResolved, activeCount, avgResponseTime } = useMetricsStore();
  const { agents } = useAgentStore();
  const { currentIncident, isSimulating } = useIncidentStore();
  const { openAgentDrawer } = useUIStore();

  const activeIncidents = isSimulating ? 1 : 0;

  const MetricBar = ({ label, value }: { label: string; value: number }) => {
    let color = 'bg-iron';
    if (value > 85) color = 'bg-crimson';
    else if (value > 60) color = 'bg-amber';

    return (
      <div className="mb-3">
        <div className="flex justify-between items-end mb-1">
          <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase">{label}</span>
          <span className="font-condensed text-[10px] text-bone">{value}%</span>
        </div>
        <div className="w-full h-[2px] bg-smoke overflow-hidden">
          <div 
            className={`h-full ${color} transition-all duration-1000 ease-in-out`} 
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <aside className="w-[220px] h-full bg-obsidian border-r border-smoke p-[16px_14px] flex flex-col gap-6 overflow-y-auto">
      
      {/* SYSTEM METRICS */}
      <section>
        <MetricBar label="CPU USAGE" value={cpu} />
        <MetricBar label="MEMORY" value={memory} />
        <MetricBar label="NETWORK I/O" value={network} />
      </section>

      {/* QUICK STAT CARDS */}
      <section className="grid grid-cols-2 gap-2">
        <div className="bg-smoke/50 border border-smoke p-2 flex flex-col items-center justify-center">
          <span className="font-display text-2xl text-crimson leading-none mb-1">{activeIncidents}</span>
          <span className="font-condensed text-[8px] tracking-wider text-ghost uppercase text-center">Active<br/>Incidents</span>
        </div>
        <div className="bg-smoke/50 border border-smoke p-2 flex flex-col items-center justify-center">
          <span className="font-display text-2xl text-gold leading-none mb-1">{totalResolved}</span>
          <span className="font-condensed text-[8px] tracking-wider text-ghost uppercase text-center">Total<br/>Resolved</span>
        </div>
      </section>

      {/* AGENT SWARM ROSTER */}
      <section>
        <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase mb-3 block">AGENT SWARM</span>
        <div className="flex flex-col gap-1">
          {agents.map((agent) => (
            <div 
              key={agent.id} 
              onClick={() => openAgentDrawer(agent.id)}
              className={`flex items-center justify-between p-1.5 border-l-2 cursor-pointer hover:bg-smoke/20 ${agent.status === 'active' ? 'border-amber bg-amber/5' : 'border-transparent'}`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${agent.status === 'idle' ? 'bg-iron' : agent.status === 'active' ? 'bg-amber animate-pulse' : 'bg-gold'}`} />
                <span className={`font-body text-[11px] ${agent.status === 'active' ? 'text-bone' : 'text-fog'}`}>
                  {agent.name}
                </span>
              </div>
              <span className="font-condensed text-[8px] tracking-[0.12em] text-ghost uppercase">
                {agent.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* AVG RESPONSE TIME */}
      <section className="mt-auto pt-4 border-t border-smoke">
        <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase block mb-1">AVG RESPONSE TIME</span>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[28px] text-bone leading-none">{avgResponseTime}</span>
          <span className="font-editorial italic text-[11px] text-ghost">last 100 incidents</span>
        </div>
      </section>

    </aside>
  );
};
export default LeftPanel;
