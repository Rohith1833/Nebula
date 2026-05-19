import React, { useMemo } from 'react';
import { Panel } from '../core/Panel';
import { useAgentStore } from '@/store/agentStore';
import { useQueryStore } from '@/store/queryStore';
import { useUIStore } from '@/store/uiStore';
import * as Lucide from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IconMap: { [key: string]: React.ComponentType<any> } = {
  Brain: Lucide.Brain,
  Database: Lucide.Database,
  Search: Lucide.Search,
  Zap: Lucide.Zap,
  ShieldCheck: Lucide.ShieldCheck,
  Mic: Lucide.Mic,
};

export const Sidebar: React.FC = () => {
  const { agents, activeAgentId, setActiveAgent } = useAgentStore();
  const { isProcessing, activityLogs } = useQueryStore();
  const { openModal } = useUIStore();

  const activeAgentCount = useMemo(() => {
    return agents.filter((a) => a.status !== 'idle').length;
  }, [agents]);

  // Aggregate simulated CPU and RAM
  const systemCpu = useMemo(() => {
    if (!isProcessing) return 5.8;
    // Calculate total active CPU load
    const activeCpu = agents.reduce((acc, a) => acc + (a.status !== 'idle' ? a.cpuLoad : 0), 0);
    return Math.min(activeCpu + 12.4, 96.2); // + base load
  }, [agents, isProcessing]);

  // Command Queue scheduler simulation based on activity logs
  const commandQueue = useMemo(() => {
    if (!isProcessing) {
      return [
        { id: 'q-standby', task: 'Swarm Core Listening...', status: 'standby', agent: 'Cluster' }
      ];
    }

    // Dynamic queue items derived from active logs
    const completedTasks = activityLogs
      .filter((log) => log.type === 'success')
      .map((log) => ({
        id: `q-${log.id}`,
        task: log.message.substring(0, 36) + '...',
        status: 'completed',
        agent: log.agentName.split(' ')[0],
      }));

    const activeTasks = agents
      .filter((a) => a.status !== 'idle' && a.activeTask)
      .map((a) => ({
        id: `q-active-${a.id}`,
        task: a.activeTask || 'Computing calculations...',
        status: 'active',
        agent: a.name.split(' ')[0],
      }));

    const queuedTasks = agents
      .filter((a) => a.status === 'idle')
      .slice(0, 2)
      .map((a) => ({
        id: `q-pending-${a.id}`,
        task: `Awaiting dispatcher signals...`,
        status: 'queued',
        agent: a.name.split(' ')[0],
      }));

    const merged = [...activeTasks, ...queuedTasks, ...completedTasks];
    return merged.slice(0, 4); // Limit stack count
  }, [agents, isProcessing, activityLogs]);

  return (
    <div className="flex flex-col gap-4 h-full select-none">
      
      {/* 1. Core Hardware Diagnostics */}
      <Panel title="System Status" contentClassName="p-4 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg">
        <div className="flex flex-col gap-4">
          
          {/* Micro Telemetry details */}
          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-cosmic-silver border-b border-cosmic-violet/15 pb-3">
            <div className="flex justify-between">
              <span>STATUS:</span>
              <span className="text-cosmic-gold font-bold">⚫ NOMINAL</span>
            </div>
            <div className="flex justify-between">
              <span>UPTIME:</span>
              <span className="text-cosmic-white">47d 23h</span>
            </div>
            <div className="flex justify-between">
              <span>IPC BUS:</span>
              <span className="text-cosmic-silver">SECURE</span>
            </div>
            <div className="flex justify-between">
              <span>TEMP CORE:</span>
              <span className="text-cosmic-gold font-bold">31°C</span>
            </div>
          </div>

          {/* CPU / Memory Status bars */}
          <div className="flex flex-col gap-3.5 pt-1">
            
            {/* CPU Bar */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-cosmic-silver">POWER DISPATCH (CPU)</span>
                <span className={systemCpu > 75 ? 'text-cosmic-magenta animate-pulse font-bold' : 'text-cosmic-gold font-semibold'}>
                  {systemCpu.toFixed(1)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-cosmic-black border border-cosmic-violet/20 rounded overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cosmic-gold to-cosmic-magenta shadow-glow"
                  animate={{ width: `${systemCpu}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* RAM Bar */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-cosmic-silver">VECTOR CONTEXT (RAM)</span>
                <span className="text-cosmic-silver font-semibold">
                  {isProcessing ? '42.8 GB / 64 GB' : '18.4 GB / 64 GB'}
                </span>
              </div>
              <div className="w-full h-1.5 bg-cosmic-black border border-cosmic-violet/20 rounded overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cosmic-magenta to-cosmic-violet shadow-glow-magenta"
                  animate={{ width: isProcessing ? '66.8%' : '28.7%' }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>

            {/* Active agent matrix stats */}
            <div className="flex items-center justify-between text-[10px] font-mono pt-1 text-cosmic-silver">
              <span>ACTIVE SWARM NODES</span>
              <span className="text-cosmic-gold font-semibold">{activeAgentCount} / 6 ONLINE</span>
            </div>
          </div>
        </div>
      </Panel>

      {/* 2. Swarm Nodes Cluster Roster */}
      <Panel title="Swarm Nodes Cluster" contentClassName="p-2 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg">
        <div className="flex flex-col gap-1">
          {agents.map((agent) => {
            const AgentIcon = IconMap[agent.iconName] || Lucide.Bot;
            const isAgentActive = agent.status !== 'idle';
            const isSelected = activeAgentId === agent.id;

            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => {
                  setActiveAgent(agent.id);
                  openModal(agent.id);
                }}
                className={`w-full flex items-center justify-between p-2 rounded text-left border transition-all duration-200 group ${
                  isSelected
                    ? 'bg-cosmic-purple/20 border-cosmic-gold/30'
                    : 'bg-transparent border-transparent hover:bg-cosmic-purple/10 hover:border-cosmic-violet/20'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="p-1.5 rounded border transition-all duration-300"
                    style={{
                      borderColor: isAgentActive ? agent.color : 'rgba(107, 63, 160, 0.25)',
                      background: isAgentActive ? `${agent.color}15` : 'rgba(27, 30, 47, 0.4)',
                    }}
                  >
                    <AgentIcon
                      size={14}
                      style={{ color: isAgentActive ? agent.color : '#B8C5D6' }}
                      className="group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-cosmic-white truncate group-hover:text-cosmic-gold transition-colors">
                      {agent.name}
                    </span>
                    <span className="block text-[9px] text-cosmic-dust truncate">
                      {agent.role}
                    </span>
                  </div>
                </div>

                {/* Status dots: gold (active) -> silver (ready) */}
                <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isAgentActive ? 'animate-pulse' : ''
                    }`}
                    style={{
                      backgroundColor: isAgentActive ? '#D4AF37' : '#B8C5D6',
                      boxShadow: isAgentActive ? `0 0 8px #D4AF37` : 'none',
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </Panel>

      {/* 3. Task Command Queue */}
      <Panel title="Command Queue" contentClassName="p-3 bg-cosmic-charcoal/40 border border-cosmic-violet/20 rounded-lg flex-1 overflow-y-auto">
        <div className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {commandQueue.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className={`p-2.5 rounded border flex flex-col gap-1 bg-cosmic-black/60 ${
                  item.status === 'active'
                    ? 'border-cosmic-gold/40 shadow-[0_0_8px_rgba(212,175,55,0.05)]'
                    : item.status === 'completed'
                    ? 'border-cosmic-violet/20'
                    : 'border-cosmic-violet/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded"
                    style={{
                      color:
                        item.status === 'active'
                          ? '#D4AF37'
                          : item.status === 'completed'
                          ? '#B8C5D6'
                          : '#4A5568',
                      background:
                        item.status === 'active'
                          ? 'rgba(212, 175, 55, 0.1)'
                          : item.status === 'completed'
                          ? 'rgba(184, 197, 214, 0.1)'
                          : 'rgba(27, 30, 47, 0.4)',
                    }}
                  >
                    {item.agent}
                  </span>
                  <div className="flex items-center gap-1">
                    {item.status === 'active' ? (
                      <Lucide.Loader2 size={10} className="animate-spin text-cosmic-gold" />
                    ) : item.status === 'completed' ? (
                      <Lucide.CheckCircle size={10} className="text-cosmic-silver" />
                    ) : (
                      <Lucide.Clock size={10} className="text-cosmic-dust" />
                    )}
                    <span className="font-mono text-[8px] text-cosmic-dust uppercase tracking-wider">
                      {item.status}
                    </span>
                  </div>
                </div>
                <p className="font-mono text-[10px] text-cosmic-silver truncate leading-relaxed">
                  {item.task}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Panel>
    </div>
  );
};
export default Sidebar;
