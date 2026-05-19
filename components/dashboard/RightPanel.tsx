'use client';

import React from 'react';
import { useIncidentStore } from '@/store/incidentStore';
import { useAgentStore } from '@/store/agentStore';

export const RightPanel: React.FC = () => {
  const { currentIncident, incidents } = useIncidentStore();
  const { agents } = useAgentStore();

  return (
    <aside className="w-[200px] h-full bg-obsidian border-l border-smoke p-[16px_12px] flex flex-col gap-6 overflow-y-auto">
      
      {/* ACTIVE INCIDENT CARD */}
      <section>
        <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase mb-3 block">ACTIVE INCIDENT</span>
        {currentIncident ? (
          <div className="bg-carbon border border-smoke p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2 h-2 rounded-full ${currentIncident.severity === 'CRITICAL' ? 'bg-crimson' : currentIncident.severity === 'HIGH' ? 'bg-ember' : 'bg-amber'}`} />
              <span className="font-data text-[10px] text-bone uppercase">{currentIncident.id}</span>
            </div>
            <p className="font-condensed text-[11px] text-fog leading-snug">{currentIncident.type}</p>
            <p className="font-condensed text-[9px] text-ghost mt-2">Started: {currentIncident.detectedAt}</p>
          </div>
        ) : (
          <div className="bg-carbon border border-smoke p-3 text-center">
            <span className="font-condensed text-[10px] text-ghost">No active incidents</span>
          </div>
        )}
      </section>

      {/* RECENT INCIDENTS */}
      <section>
        <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase mb-3 block">RECENT INCIDENTS</span>
        <div className="flex flex-col gap-2">
          {incidents.slice(0, 4).map((inc) => (
            <div key={inc.id} className="flex flex-col gap-1 pb-2 border-b border-smoke last:border-0">
              <div className="flex items-center justify-between">
                <span className="font-data text-[9px] text-bone">{inc.id}</span>
                <span className={`font-condensed text-[8px] px-1 py-0.5 border ${inc.severity === 'CRITICAL' ? 'border-crimson text-crimson' : inc.severity === 'HIGH' ? 'border-ember text-ember' : inc.severity === 'MEDIUM' ? 'border-amber text-amber' : 'border-silver text-silver'}`}>
                  {inc.severity}
                </span>
              </div>
              <span className="font-condensed text-[10px] text-fog truncate">{inc.type}</span>
              <span className="font-condensed text-[8px] text-ghost">{inc.elapsed}</span>
            </div>
          ))}
          {incidents.length === 0 && (
            <span className="font-condensed text-[10px] text-ghost italic text-center py-2">System baseline clean.</span>
          )}
        </div>
      </section>

      {/* SWARM HEALTH */}
      <section>
        <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase mb-3 block">SWARM HEALTH</span>
        <div className="flex flex-col gap-3">
          {agents.map((agent) => (
            <div key={agent.id} className="flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <span className="font-condensed text-[10px] text-fog">{agent.name}</span>
                <span className="font-data text-[9px] text-bone">100%</span>
              </div>
              <div className="w-full h-[2px] bg-smoke">
                <div 
                  className="h-full transition-all duration-500" 
                  style={{ width: '100%', backgroundColor: agent.color }} 
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEBULA WORDMARK */}
      <section className="mt-auto pt-4 flex flex-col gap-1">
        <span className="font-display text-[14px] text-ghost leading-none">NEBULA AI</span>
        <span className="font-condensed text-[8px] text-ghost/40 uppercase tracking-widest">CrewAI · LangGraph · GPT-4o</span>
      </section>

    </aside>
  );
};
export default RightPanel;
