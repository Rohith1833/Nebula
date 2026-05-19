import React, { useMemo, useEffect, useState } from 'react';
import { Panel } from '../core/Panel';
import { MetricGauge } from '../visualization/MetricGauge';
import { useAgentStore } from '@/store/agentStore';
import { useQueryStore } from '@/store/queryStore';
import * as Lucide from 'lucide-react';
import { motion } from 'framer-motion';

export const MetricsPanel: React.FC = () => {
  const { agents } = useAgentStore();
  const { isProcessing, queryHistory } = useQueryStore();
  const [systime, setSystime] = useState('');

  // Periodically generate simulated cosmic diagnostics
  const [diagnostics, setDiagnostics] = useState<string[]>([
    'VPC socket listener bound on Orion port 443.',
    'Pinecone episodic nodes cached in context buffer.',
    'System core in cosmic standby mode. Health nominal.',
  ]);

  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      setSystime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);

    const logInterval = setInterval(() => {
      const events = [
        'Cosmic path check: 100% IPC packet success.',
        'Flushed context cache vector maps (0.008ms).',
        'Zustand model registry synced to space orbit.',
        'Stellar data path verified. High frequency stream OK.',
        'Memory Agent heartbeats verified: nominal.',
        'Restricted VM shell keys updated inside sandbox.',
        'Pinecone database synchronization complete.',
      ];
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      setDiagnostics((prev) => [randomEvent, ...prev.slice(0, 7)]);
    }, 4500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(logInterval);
    };
  }, []);

  const totalQueries = useMemo(() => {
    return 1247 + queryHistory.length - 2; // Offset initial preloaded history
  }, [queryHistory]);

  return (
    <div className="flex flex-col gap-4 h-full select-none">
      
      {/* 1. Swarm Core Telemetry Gauges */}
      <Panel title="Core Telemetry" contentClassName="p-4 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg">
        <div className="flex flex-col gap-4">
          <div className="flex justify-around items-center gap-1.5 py-1">
            <MetricGauge
              value={99.2}
              label="Success rate"
              subLabel="Score"
              color="#D4AF37" // Supernova Gold
              glowColor="rgba(212, 175, 55, 0.3)"
              size={90}
              strokeWidth={5}
            />
            <MetricGauge
              value={isProcessing ? 78.4 : 14.5}
              label="Sync rate"
              subLabel="Telemetry"
              color="#7B2D7F" // Nebula Magenta
              glowColor="rgba(123, 45, 127, 0.3)"
              size={90}
              strokeWidth={5}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-center pt-2 border-t border-cosmic-violet/15 text-xs font-mono">
            <div className="p-2 bg-cosmic-black/60 rounded border border-cosmic-violet/10">
              <span className="block text-cosmic-dust text-[9px] uppercase tracking-wider">QUERIES RUN</span>
              <span className="block text-sm font-bold text-cosmic-white mt-0.5">{totalQueries}</span>
            </div>
            <div className="p-2 bg-cosmic-black/60 rounded border border-cosmic-violet/10">
              <span className="block text-cosmic-dust text-[9px] uppercase tracking-wider">AVG RESPONSE</span>
              <span className="block text-sm font-bold text-cosmic-white mt-0.5">1.8s</span>
            </div>
          </div>
        </div>
      </Panel>

      {/* 2. Specialist Performance Indexes */}
      <Panel title="Agent Performance" contentClassName="p-3 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-[9px] font-mono text-cosmic-dust border-b border-cosmic-violet/15 pb-1.5 mb-1">
            <span>COSMIC SPECIALIST</span>
            <span>SPEED (MS) / ACCURACY</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {agents.map((agent) => (
              <div key={agent.id} className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-cosmic-white font-medium">{agent.name.split(' ')[0]}</span>
                  <span className="text-cosmic-silver">
                    {agent.responseTime}ms •{' '}
                    <span className="text-cosmic-gold font-bold">{agent.successRate}%</span>
                  </span>
                </div>
                {/* Visual horizontal micro progress-bar */}
                <div className="w-full h-1 bg-cosmic-black rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(99, (300 / agent.responseTime) * 100)}%`,
                      background: `linear-gradient(to right, ${agent.color}, #7B2D7F)`,
                      opacity: 0.85,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* 3. Diagnostic Console Shell */}
      <Panel title="Diagnostics Console" contentClassName="p-3 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg flex-1 overflow-hidden" className="flex-1">
        <div className="flex flex-col h-full gap-2 font-mono text-[9px]">
          
          {/* Ticker header */}
          <div className="flex justify-between items-center text-cosmic-dust border-b border-cosmic-violet/15 pb-1 flex-shrink-0 select-none">
            <span>SYS_TIME: {systime || '20:17:19'}</span>
            <span className="text-cosmic-gold flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-cosmic-gold animate-ping" />
              TTY-2 ACTIVE
            </span>
          </div>

          {/* Diagnostics rows */}
          <div className="flex-1 overflow-y-auto space-y-2 select-text leading-relaxed scrollbar-thin">
            {diagnostics.map((log, index) => (
              <div key={index} className="text-cosmic-silver break-words">
                <span className="text-cosmic-gold mr-1.5">&gt;&gt;</span>
                {log}
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
};
export default MetricsPanel;
