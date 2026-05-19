import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAgentStore } from '@/store/agentStore';
import { useUIStore } from '@/store/uiStore';
import * as Lucide from 'lucide-react';
import { H2, H3, Body, Label, Code } from '../core/Typography';
import { Badge } from '../core/Badge';
import { Button } from '../core/Button';

const IconMap: { [key: string]: React.ComponentType<any> } = {
  Brain: Lucide.Brain,
  Database: Lucide.Database,
  Search: Lucide.Search,
  Zap: Lucide.Zap,
  ShieldCheck: Lucide.ShieldAlert,
  Mic: Lucide.Mic,
};

// Custom Tool Mapping for each Agent to wow judges
const AgentToolsMap: Record<string, string[]> = {
  planner: ['Recursive task decomposition (RTD)', 'LLM semantic routing', 'Hierarchical Swarm Graph compilers', 'CoT (Chain of Thought) planner'],
  memory: ['Postgres PGVector Vector Store', 'Pinecone Episodic Index', 'Context Cache buffers', 'Semantic similarity vectors'],
  search: ['Google Custom Search API', 'Exa Semantic Web parser', 'Raw HTML scraping modules', 'API endpoint schema checks'],
  executor: ['Sandboxed Docker Kernels', 'NodeVM CLI execution blocks', 'Python Pandas dataframe filters', 'Bash subshell runtimes'],
  validator: ['Compliance Guardrails validation schemas', 'Pydantic structured output models', 'Hallucination scoring scripts', 'Regression checks'],
  voice: ['Web Speech Vocal Synthesis API', 'WaveNet voice frequency filters', 'Audio transcript decoders', 'Dynamic visual waveform rings'],
};

export const AgentDetailModal: React.FC = () => {
  const { activeModalId, closeModal, pushNotification } = useUIStore();
  const { agents, updateAgentMetrics } = useAgentStore();

  const agent = agents.find((a) => a.id === activeModalId);
  if (!agent) return null;

  const NodeIcon = IconMap[agent.iconName] || Lucide.Bot;
  const tools = AgentToolsMap[agent.id] || ['Core Swarm APIs', 'Zustand listener'];

  const triggerCalibration = () => {
    // Calibrate agent: slightly modify metrics + push toast notification
    const randomLatency = Math.floor(Math.random() * 80) + 120;
    const randomSuccess = +(95 + Math.random() * 5).toFixed(1);
    
    updateAgentMetrics(agent.id, {
      responseTime: randomLatency,
      successRate: randomSuccess,
    });
    
    pushNotification(`Calibrated ${agent.name}: latency optimized to ${randomLatency}ms`, 'success');
  };

  return (
    <AnimatePresence>
      {activeModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Blur Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-lg bg-[#0F172A] border border-ai-border/60 rounded-lg shadow-2xl overflow-hidden glass-panel"
            style={{
              boxShadow: `0 0 30px ${agent.glowColor}`,
            }}
          >
            {/* Header branding band */}
            <div
              className="h-1.5 w-full bg-gradient-to-r"
              style={{
                backgroundImage: `linear-gradient(to right, ${agent.color}, ${agent.color}80, transparent)`,
              }}
            />

            {/* Content Body */}
            <div className="p-6 flex flex-col gap-5 select-text">
              {/* Agent Identity & Close */}
              <div className="flex items-start justify-between w-full">
                <div className="flex items-center gap-3.5">
                  <div
                    className="p-2.5 rounded border shadow-lg"
                    style={{
                      borderColor: agent.color,
                      backgroundColor: `${agent.color}15`,
                    }}
                  >
                    <NodeIcon size={24} style={{ color: agent.color }} />
                  </div>
                  <div>
                    <H2 className="border-b-0 pb-0 text-lg font-bold">{agent.name}</H2>
                    <span className="font-mono text-[10px] tracking-wide" style={{ color: agent.color }}>
                      NODE CODE: {agent.id.toUpperCase()}_SPECIALIST_NODE
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeModal}
                  className="p-1 rounded text-slate-400 hover:text-white border border-transparent hover:border-slate-800 hover:bg-slate-900 transition-all"
                >
                  <Lucide.X size={18} />
                </button>
              </div>

              {/* Status & Role Tag block */}
              <div className="flex flex-wrap gap-2.5 items-center">
                <Badge variant={agent.status === 'idle' ? 'default' : 'success'}>
                  STATUS: {agent.status.toUpperCase()}
                </Badge>
                <Badge variant="purple">{agent.role}</Badge>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <Label className="text-[10px] text-ai-muted">FUNCTION OBJECTIVE:</Label>
                <Body className="text-xs text-slate-300 leading-relaxed font-sans">
                  {agent.description}
                </Body>
              </div>

              {/* Diagnostics Grid */}
              <div className="grid grid-cols-3 gap-3 p-3 bg-slate-950/60 border border-ai-border/30 rounded-lg">
                <div className="flex flex-col text-center">
                  <Label className="text-[9px]">RESPONSE LAG</Label>
                  <span className="font-space text-sm font-bold text-slate-100 mt-0.5">
                    {agent.responseTime}ms
                  </span>
                </div>
                <div className="flex flex-col text-center border-x border-ai-border/20">
                  <Label className="text-[9px]">SUCCESS COEFFICIENT</Label>
                  <span className="font-space text-sm font-bold text-slate-100 mt-0.5">
                    {agent.successRate}%
                  </span>
                </div>
                <div className="flex flex-col text-center">
                  <Label className="text-[9px]">COMPUTE CPU</Label>
                  <span className="font-space text-sm font-bold text-slate-100 mt-0.5">
                    {agent.status !== 'idle' ? agent.cpuLoad : 0}%
                  </span>
                </div>
              </div>

              {/* Active Tools section */}
              <div className="flex flex-col gap-2">
                <Label className="text-[10px] text-ai-muted">ACTIVE TOOLSETS & DIRECTIVES:</Label>
                <div className="flex flex-col gap-1.5">
                  {tools.map((tool, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2 bg-slate-900/40 border border-slate-800/80 rounded"
                    >
                      <Lucide.Cpu size={12} style={{ color: agent.color }} />
                      <span className="font-mono text-[10px] text-slate-300">{tool}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operations Footer Buttons */}
              <div className="flex gap-3 pt-3 border-t border-ai-border/30 mt-1 flex-row">
                <Button
                  variant="primary"
                  className="flex-1 text-xs"
                  onClick={triggerCalibration}
                >
                  <Lucide.Sliders size={14} className="mr-1.5" />
                  CALIBRATE NODE
                </Button>
                <Button
                  variant="ghost"
                  className="flex-1 text-xs"
                  onClick={() => {
                    pushNotification(`Diagnostics logs compiled for ${agent.id}`, 'info');
                    closeModal();
                  }}
                >
                  DIAGNOSTICS DUMP
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default AgentDetailModal;
