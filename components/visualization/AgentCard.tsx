import React from 'react';
import { Agent, useAgentStore } from '@/store/agentStore';
import { Card } from '../core/Card';
import { Badge } from '../core/Badge';
import { H3, Muted, Label, Code } from '../core/Typography';
import * as Lucide from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { motion } from 'framer-motion';

const IconMap: { [key: string]: React.ComponentType<any> } = {
  Brain: Lucide.Brain,
  Database: Lucide.Database,
  Search: Lucide.Search,
  Zap: Lucide.Zap,
  ShieldCheck: Lucide.ShieldCheck,
  Mic: Lucide.Mic,
};

interface AgentCardProps {
  agent: Agent;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const { activeAgentId, setActiveAgent } = useAgentStore();
  const { openModal } = useUIStore();
  
  const NodeIcon = IconMap[agent.iconName] || Lucide.Bot;
  const isSelected = activeAgentId === agent.id;
  const isActive = agent.status !== 'idle';

  const statusVariants: Record<Agent['status'], 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple'> = {
    idle: 'default',
    planning: 'info',
    thinking: 'purple',
    retrieving: 'warning',
    executing: 'error',
    validating: 'success',
    speaking: 'info',
    completed: 'success',
    error: 'error',
  };

  return (
    <Card
      active={isSelected || isActive}
      activeColor={agent.color}
      activeGlow={agent.glowColor}
      className="p-4 flex flex-col h-full gap-3 cursor-pointer group"
      onClick={() => {
        setActiveAgent(agent.id);
        openModal(agent.id);
      }}
    >
      {/* Header section with Icon, Name, and Status Badge */}
      <div className="flex items-start justify-between w-full">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded border transition-all duration-300"
            style={{
              borderColor: isSelected || isActive ? agent.color : 'rgba(51, 65, 85, 0.4)',
              background: isSelected || isActive ? `${agent.color}15` : 'rgba(30, 41, 59, 0.4)',
              boxShadow: isSelected || isActive ? `0 0 10px ${agent.glowColor}` : 'none',
            }}
          >
            <NodeIcon size={20} style={{ color: isSelected || isActive ? agent.color : '#94A3B8' }} />
          </div>
          <div>
            <H3 className="group-hover:text-white transition-colors text-sm font-semibold">{agent.name}</H3>
            <Muted className="text-[11px] block tracking-wide">{agent.role}</Muted>
          </div>
        </div>
        <Badge variant={statusVariants[agent.status]}>{agent.status}</Badge>
      </div>

      {/* Description */}
      <p className="text-xs text-ai-muted line-clamp-2 leading-relaxed flex-grow">
        {agent.description}
      </p>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-ai-border/30">
        <div className="flex flex-col">
          <Label className="text-[9px]">Latency</Label>
          <span className="font-space text-xs font-semibold text-slate-200 mt-0.5">
            {agent.responseTime}ms
          </span>
        </div>
        <div className="flex flex-col">
          <Label className="text-[9px]">Accuracy</Label>
          <span className="font-space text-xs font-semibold text-slate-200 mt-0.5">
            {agent.successRate}%
          </span>
        </div>
        <div className="flex flex-col">
          <Label className="text-[9px]">CPU load</Label>
          <span className="font-space text-xs font-semibold text-slate-200 mt-0.5">
            {isActive ? agent.cpuLoad : 0}%
          </span>
        </div>
      </div>

      {/* Active Sub-Task Thread Display */}
      {isActive && agent.activeTask && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-2 p-2 rounded border bg-slate-900/60 flex flex-col gap-1"
          style={{ borderColor: `${agent.color}40` }}
        >
          <Label className="text-[8px] flex items-center gap-1" style={{ color: agent.color }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
            Active Thread
          </Label>
          <Code className="text-[10px] break-all border-none bg-transparent p-0 text-slate-300 font-mono">
            {agent.activeTask}
          </Code>
        </motion.div>
      )}
    </Card>
  );
};
export default AgentCard;
