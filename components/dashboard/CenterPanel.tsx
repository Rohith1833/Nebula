'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIncidentStore, LogEntry } from '@/store/incidentStore';
import { useAgentStore } from '@/store/agentStore';
import { useUIStore } from '@/store/uiStore';
import { Hexagon, CheckCircle } from 'lucide-react';
import SLATimer from '@/components/ui/SLATimer';

const SCENARIOS = [
  "DDoS Attack",
  "CPU Spike",
  "Brute Force Login",
  "Database Failure",
  "API Abuse"
];

export const CenterPanel: React.FC = () => {
  const { currentIncident, isSimulating, isResolved, activityLog, setSimulating, resolveIncident, setCurrentIncident, resetIncident } = useIncidentStore();
  const { agents } = useAgentStore();
  const { selectedScenario, setSelectedScenario, openAgentDrawer } = useUIStore();
  
  // Create a ref to auto-scroll the log
  const logEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activityLog]);

  const handleSimulate = () => {
    resetIncident();
    setSimulating(true);
    setCurrentIncident({
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      type: SCENARIOS[selectedScenario],
      severity: 'CRITICAL',
      detectedAt: new Date().toLocaleTimeString(),
      elapsed: '00:00',
      slaLimit: 30,
    });

    // We'll wire up actual simulation timing in Phase 1 #6
  };

  const handleReset = () => {
    resetIncident();
  };

  return (
    <div className="flex-1 h-full flex flex-col bg-void relative">
      
      {/* ACTIVE INCIDENT BANNER */}
      <AnimatePresence>
        {currentIncident && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`w-full flex items-center px-6 border-b flex-shrink-0 ${
              currentIncident.severity === 'CRITICAL' ? 'bg-crimson/20 border-crimson/40' : 'bg-ember/20 border-ember/40'
            }`}
          >
            <div className="flex items-center gap-3 w-1/3">
              <span className={`px-2 py-0.5 text-[10px] font-condensed tracking-wider border ${currentIncident.severity === 'CRITICAL' ? 'border-crimson text-crimson bg-crimson/10' : 'border-ember text-ember bg-ember/10'}`}>
                {currentIncident.severity}
              </span>
              <span className="font-condensed text-[12px] text-bone tracking-wide">{currentIncident.type}</span>
            </div>
            
            <div className="flex items-center justify-center gap-4 w-1/3">
              <span className="font-data text-[12px] text-ghost">{currentIncident.id}</span>
              <span className="font-condensed text-[12px] text-fog">ELAPSED: <span className="text-bone">{currentIncident.elapsed}</span></span>
            </div>

            <div className="flex items-center justify-end w-1/3">
              <SLATimer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-6 flex flex-col gap-6 flex-1 overflow-hidden">
        
        {/* SCENARIO SELECTOR + SIMULATE BUTTON */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {SCENARIOS.map((scenario, idx) => (
              <button
                key={scenario}
                onClick={() => setSelectedScenario(idx)}
                disabled={isSimulating}
                className={`px-3 py-1.5 font-condensed text-[10px] tracking-[0.1em] border transition-colors ${
                  selectedScenario === idx 
                    ? 'border-amber text-amber bg-amber/10' 
                    : 'border-smoke text-ghost hover:border-fog hover:text-fog'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {scenario}
              </button>
            ))}
          </div>

          {!isResolved ? (
            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className={`font-display text-[16px] tracking-[0.12em] px-10 py-2 border transition-all ${
                isSimulating ? 'border-smoke text-ghost cursor-not-allowed' : 'border-amber text-amber hover:bg-amber/10 shadow-glow-amber'
              }`}
            >
              SIMULATE INCIDENT
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="font-display text-[16px] tracking-[0.12em] px-10 py-2 border border-iron text-fog hover:text-bone hover:border-ghost transition-colors"
            >
              RESET
            </button>
          )}
        </div>

        {/* AGENT CARDS GRID */}
        <div className="grid grid-cols-6 gap-3">
          {agents.map((agent) => {
            const isIdle = agent.status === 'idle';
            const isActive = agent.status === 'active';
            const isDone = agent.status === 'done';

            return (
              <div 
                key={agent.id}
                onClick={() => openAgentDrawer(agent.id)}
                className={`flex flex-col items-center justify-between h-[80px] p-2 border transition-all duration-400 ease-cinematic cursor-pointer hover:border-fog ${
                  isIdle ? 'bg-carbon/80 border-smoke' : 
                  isActive ? 'border-opacity-40 shadow-lg scale-[1.02]' : 
                  'bg-gold/5 border-gold/20'
                }`}
                style={{
                  borderColor: isActive ? agent.color : undefined,
                  backgroundColor: isActive ? `${agent.color}15` : undefined
                }}
              >
                <div className="text-bone opacity-80 mt-1">
                  <Hexagon size={18} strokeWidth={1.5} color={isActive ? agent.color : isDone ? '#D4A017' : '#4A4A52'} />
                </div>
                <span className="font-condensed text-[11px] tracking-[0.1em] text-bone text-center leading-tight">
                  {agent.name}
                </span>
                <span className={`font-condensed text-[8px] tracking-wider ${
                  isIdle ? 'text-ghost' : isActive ? 'animate-pulse' : 'text-gold'
                }`}
                style={{ color: isActive ? agent.color : undefined }}
                >
                  {isIdle ? '○ IDLE' : isActive ? '● ACTIVE' : '✓ DONE'}
                </span>
              </div>
            );
          })}
        </div>

        {/* PROGRESS BAR */}
        <AnimatePresence>
          {isSimulating && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="w-full h-[1px] bg-smoke relative"
            >
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-bone to-amber animate-[drawLine_14.2s_linear_forwards]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* LIVE ACTIVITY LOG */}
        <div className="flex-1 flex flex-col min-h-0 bg-carbon/20 border border-smoke">
          <div className="px-4 py-3 border-b border-smoke flex items-center justify-between bg-obsidian/50">
            <span className="font-condensed text-[10px] tracking-[0.2em] text-fog uppercase">LIVE SWARM ACTIVITY</span>
            {isSimulating && <span className="font-display text-[12px] text-amber animate-pulse tracking-widest">● LIVE</span>}
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
            {activityLog.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center opacity-60">
                <Hexagon size={32} className="text-smoke mb-4" strokeWidth={1} />
                <span className="font-display text-[16px] tracking-[0.2em] text-ghost">SWARM IDLE</span>
                <span className="font-editorial italic text-[13px] text-ghost/60 mt-2">Awaiting simulation trigger...</span>
              </div>
            ) : (
              activityLog.map((log) => {
                const agent = agents.find(a => a.id === log.agentId);
                const color = agent?.color || '#A8A9B0';
                
                return (
                  <motion.div 
                    key={log.id}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full bg-[#141418]/80 flex"
                    style={{ borderLeft: `2px solid ${color}` }}
                  >
                    <div className="pt-2.5 px-3">
                      <span className="block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                    </div>
                    <div className="py-2 pr-4 flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-condensed text-[10px] tracking-wider uppercase" style={{ color }}>{log.agentName}</span>
                        <span className="font-data text-[9px] text-ghost">{log.timestamp}</span>
                        {log.isComplete && <span className="font-condensed text-[8px] bg-gold/10 text-gold px-1.5 py-0.5 ml-auto">COMPLETE</span>}
                      </div>
                      <p className="font-editorial text-[14px] text-bone leading-relaxed">
                        {log.message}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}

            {/* RESOLUTION CARD */}
            <AnimatePresence>
              {isResolved && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="mt-6 bg-gold/5 border border-gold/25 p-6 flex flex-col items-center text-center"
                >
                  <CheckCircle size={24} className="text-gold mb-3" />
                  <span className="font-display text-[20px] text-gold tracking-widest mb-2">INCIDENT RESOLVED</span>
                  <span className="font-editorial italic text-[13px] text-gold/70 mb-6">
                    14.2s resolution · 94.7% confidence · False positive: NO
                  </span>
                  
                  <div className="flex items-center gap-4">
                    <button className="font-display text-[14px] tracking-widest px-6 py-2 border border-amber text-amber hover:bg-amber/10 transition-colors">
                      APPROVE RESPONSE PLAN
                    </button>
                    <button className="font-display text-[14px] tracking-widest px-6 py-2 border border-ghost text-fog hover:border-bone hover:text-bone transition-colors">
                      GENERATE REPORT
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div ref={logEndRef} />
          </div>
        </div>

      </div>
    </div>
  );
};
export default CenterPanel;
