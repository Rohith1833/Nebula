import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQueryStore } from '@/store/queryStore';
import * as Lucide from 'lucide-react';

const AgentColorMap: Record<string, string> = {
  planner: '#D4AF37',   // Supernova Gold
  memory: '#7B2D7F',    // Nebula Magenta
  search: '#1A4D5C',    // Stellar Teal
  executor: '#D4AF37',  // Supernova Gold
  validator: '#B8C5D6',  // Stellar Silver
  voice: '#6B3FA0',     // Aurora Violet
};

const LogIconMap = {
  info: Lucide.Info,
  success: Lucide.CheckCircle2,
  warning: Lucide.AlertTriangle,
  error: Lucide.XCircle,
  code: Lucide.Terminal,
  search: Lucide.Globe,
};

export const AgentActivityFeed: React.FC = () => {
  const { activityLogs, isProcessing, queryHistory } = useQueryStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activityLogs]);

  const latestHistory = queryHistory[0];

  return (
    <div className="flex flex-col h-[280px] bg-cosmic-black/70 border border-cosmic-violet/20 rounded-lg overflow-hidden select-none">
      
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-cosmic-charcoal/80 border-b border-cosmic-violet/20">
        <span className="font-mono text-[9px] font-bold text-cosmic-silver uppercase tracking-widest flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-cosmic-gold animate-pulse shadow-glow' : 'bg-cosmic-dust'}`} />
          SWARM ACTIVITY FEEDLOG
        </span>
        <span className="font-mono text-[9px] text-cosmic-dust uppercase tracking-wider">
          {activityLogs.length} COORDINATES
        </span>
      </div>

      {/* Logs Scroll container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 select-text scrollbar-thin">
        <AnimatePresence initial={false}>
          {activityLogs.length > 0 ? (
            activityLogs.map((log) => {
              const LogIcon = LogIconMap[log.type] || Lucide.Bot;
              const agentColor = AgentColorMap[log.agentId] || '#F5F7FA';

              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3 items-start text-xs font-mono"
                >
                  {/* Timestamp */}
                  <span className="text-[9px] text-cosmic-dust tracking-tighter mt-1 select-none whitespace-nowrap min-w-[76px]">
                    [{log.timestamp}]
                  </span>

                  {/* Agent badge bubble */}
                  <span
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border flex-shrink-0 select-none"
                    style={{
                      borderColor: `${agentColor}30`,
                      color: agentColor,
                      background: `${agentColor}10`,
                    }}
                  >
                    {log.agentName.split(' ')[0]}
                  </span>

                  {/* Log contents */}
                  <div className="flex-1 flex gap-2 items-start min-w-0">
                    <LogIcon
                      size={14}
                      className="mt-0.5 flex-shrink-0"
                      style={{
                        color:
                          log.type === 'success'
                            ? '#D4AF37' // Gold
                            : log.type === 'warning'
                            ? '#7B2D7F' // Magenta
                            : log.type === 'error'
                            ? '#6B3FA0'
                            : log.type === 'code'
                            ? '#B8C5D6'
                            : '#1A4D5C',
                      }}
                    />

                    {log.type === 'code' ? (
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-cosmic-silver leading-normal break-all">
                          {log.message}
                        </p>
                        {log.payload && (
                          <pre className="mt-1 p-2 bg-cosmic-black border border-cosmic-violet/20 rounded text-[9px] text-cosmic-gold overflow-x-auto leading-relaxed select-text">
                            <code>{log.payload}</code>
                          </pre>
                        )}
                      </div>
                    ) : (
                      <p className="text-[10px] text-cosmic-white leading-normal">
                        {log.message}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 opacity-70">
              <Lucide.Compass size={32} className="text-cosmic-dust mb-2 animate-pulse" />
              <p className="font-mono text-[9px] font-bold text-cosmic-dust uppercase tracking-widest">
                TELEMETRY PATHWAY STANDBY
              </p>
              <p className="font-body text-[11px] text-cosmic-dust max-w-[240px] mt-1 leading-relaxed">
                Enter a query command or trigger the pre-loaded suggestions list to observe the multi-agent orchestration.
              </p>
            </div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Query final summary section (if completed) */}
      {!isProcessing && latestHistory && latestHistory.result && activityLogs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 border-t border-cosmic-gold/30 bg-cosmic-purple/20 backdrop-blur"
        >
          <div className="flex items-start gap-2.5">
            <Lucide.Sparkles size={16} className="text-cosmic-gold flex-shrink-0 mt-0.5 animate-pulse" />
            <div className="flex-1 min-w-0 select-text">
              <span className="font-mono text-[9px] font-bold text-cosmic-gold uppercase tracking-widest block">
                SWARM ALIGNED REPORT SUMMARY
              </span>
              <p className="font-body text-xs text-cosmic-white leading-relaxed mt-1">
                {latestHistory.result}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
export default AgentActivityFeed;
