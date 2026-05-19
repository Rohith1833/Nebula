import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAgentStore } from '@/store/agentStore';
import { useQueryStore } from '@/store/queryStore';
import * as Lucide from 'lucide-react';
import { useUIStore } from '@/store/uiStore';

const IconMap: { [key: string]: React.ComponentType<any> } = {
  Brain: Lucide.Brain,
  Database: Lucide.Database,
  Search: Lucide.Search,
  Zap: Lucide.Zap,
  ShieldCheck: Lucide.ShieldCheck,
  Mic: Lucide.Mic,
};

export const AgentNetworkGraph: React.FC = () => {
  const { agents, activeAgentId, setActiveAgent } = useAgentStore();
  const { isProcessing } = useQueryStore();
  const { openModal } = useUIStore();

  const width = 440;
  const height = 440;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 130;

  // Calculate coordinates for the 6 agents in a perfect circle
  const agentNodes = useMemo(() => {
    return agents.map((agent, index) => {
      const angle = (index * 2 * Math.PI) / agents.length - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      return {
        ...agent,
        x,
        y,
        angle,
      };
    });
  }, [agents, centerX, centerY, radius]);

  return (
    <div className="relative flex items-center justify-center w-full h-[450px] select-none">
      
      {/* Visual background scanning star arcs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[380px] h-[380px] rounded-full border border-cosmic-violet/20 animate-[spin_100s_linear_infinite]" />
        <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-cosmic-gold/25 animate-[spin_50s_linear_infinite]" />
        <div className="absolute w-[180px] h-[180px] rounded-full border border-double border-cosmic-purple/40" />
      </div>

      <svg width={width} height={height} className="relative z-10 overflow-visible">
        <defs>
          {/* Cosmic Gold Filters */}
          <filter id="glow-gold" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-magenta" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          
          {/* Gradients for Communication Lasers */}
          {agentNodes.map((node) => (
            <linearGradient
              key={`grad-${node.id}`}
              id={`grad-${node.id}`}
              x1={node.x}
              y1={node.y}
              x2={centerX}
              y2={centerY}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={node.color} stopOpacity="0.85" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.08" />
            </linearGradient>
          ))}
        </defs>

        {/* Ambient Orbit line */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="rgba(107, 63, 160, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Dynamic Communication Lasers */}
        {agentNodes.map((node) => {
          const isNodeActive = node.id === activeAgentId && node.status !== 'idle';
          return (
            <g key={`link-${node.id}`}>
              {/* Secondary faint connector link */}
              <line
                x1={node.x}
                y1={node.y}
                x2={centerX}
                y2={centerY}
                stroke={isNodeActive ? node.color : 'rgba(107, 63, 160, 0.15)'}
                strokeWidth={isNodeActive ? '2.5' : '1'}
                className="transition-all duration-500"
              />

              {/* Pulsing visual laser beams */}
              {isNodeActive && (
                <>
                  <motion.line
                    x1={node.x}
                    y1={node.y}
                    x2={centerX}
                    y2={centerY}
                    stroke={`url(#grad-${node.id})`}
                    strokeWidth="4.5"
                    filter="url(#glow-gold)"
                    initial={{ strokeDasharray: '8 200', strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: [100, -100] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  />
                  {/* Energy particle flowing */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="4.5"
                    fill={node.color}
                    filter="url(#glow-magenta)"
                    animate={{
                      cx: [node.x, centerX],
                      cy: [node.y, centerY],
                      scale: [1.2, 0.6],
                    }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: 'easeIn' }}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Central Swarm standby core */}
        <g className="cursor-pointer">
          <circle
            cx={centerX}
            cy={centerY}
            r="38"
            fill="#0A0E27"
            stroke={isProcessing ? '#D4AF37' : '#2D1B4E'}
            strokeWidth="2.5"
            className="transition-all duration-500"
          />

          {/* Core glow ring */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r="38"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.5"
            animate={
              isProcessing
                ? { scale: [1, 1.28, 1], opacity: [0.65, 0.12, 0.65] }
                : { opacity: 0.25 }
            }
            transition={{ repeat: Infinity, duration: 2.5 }}
          />

          {/* Quantum core visual center */}
          <circle
            cx={centerX}
            cy={centerY}
            r="22"
            fill="rgba(212, 175, 55, 0.05)"
            stroke={isProcessing ? '#D4AF37' : '#2D1B4E'}
            strokeWidth="1"
            className="transition-all duration-500"
          />

          {/* Central Pulsing Particle */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r="10"
            fill={isProcessing ? '#D4AF37' : '#7B2D7F'}
            filter={isProcessing ? 'url(#glow-gold)' : ''}
            animate={
              isProcessing
                ? { scale: [1, 1.45, 1], opacity: [1, 0.75, 1] }
                : { scale: 1, opacity: 0.65 }
            }
            transition={{ repeat: Infinity, duration: 1.5 }}
          />

          {/* Tech text indicator */}
          <text
            x={centerX}
            y={centerY + 55}
            textAnchor="middle"
            fill={isProcessing ? '#D4AF37' : '#B8C5D6'}
            className="font-mono text-[9px] font-bold uppercase tracking-widest select-none transition-colors duration-500"
          >
            {isProcessing ? 'SWARM ACTIVE' : 'CORE STANDBY'}
          </text>
        </g>

        {/* Nodes (Specialized Swarm Specialists) */}
        {agentNodes.map((node) => {
          const NodeIcon = IconMap[node.iconName] || Lucide.Bot;
          const isActive = node.id === activeAgentId && node.status !== 'idle';
          const isSelected = activeAgentId === node.id;

          return (
            <g
              key={node.id}
              className="cursor-pointer select-none"
              onClick={() => {
                setActiveAgent(node.id);
                openModal(node.id);
              }}
            >
              {/* Glow field for active node */}
              <AnimatePresence>
                {isActive && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="34"
                    fill="none"
                    stroke={node.color}
                    strokeWidth="1.5"
                    filter="url(#glow-magenta)"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: [0.5, 0.95, 0.5], scale: [1, 1.15, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}
              </AnimatePresence>

              {/* Node Outer Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="26"
                fill="#1B1E2F"
                stroke={isSelected ? '#D4AF37' : 'rgba(107, 63, 160, 0.5)'}
                strokeWidth={isSelected ? '2.5' : '1.5'}
                className="transition-all duration-300 shadow-2xl"
              />

              {/* Internal agent status dot ring */}
              {node.status !== 'idle' && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="26"
                  fill="none"
                  stroke={node.color}
                  strokeWidth="1.5"
                  className="animate-ping opacity-35"
                />
              )}

              {/* Node Icon */}
              <g transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                <NodeIcon
                  size={24}
                  style={{ color: isSelected || isActive ? node.color : '#B8C5D6' }}
                  className="transition-colors duration-300"
                />
              </g>

              {/* Agent text labels */}
              <g transform={`translate(${node.x}, ${node.y})`}>
                {/* Background pill for text visibility */}
                <rect
                  x="-50"
                  y="34"
                  width="100"
                  height="16"
                  rx="3"
                  fill="rgba(10, 14, 39, 0.95)"
                  stroke="rgba(107, 63, 160, 0.3)"
                  strokeWidth="0.5"
                />
                
                {/* Agent Name label */}
                <text
                  x="0"
                  y="45"
                  textAnchor="middle"
                  fill={isSelected ? '#D4AF37' : '#F5F7FA'}
                  className="font-heading text-[9px] font-bold tracking-wide select-none pointer-events-none"
                >
                  {node.name.split(' ')[0]}
                </text>
                
                {/* Mini Status chip */}
                {node.status !== 'idle' && (
                  <text
                    x="0"
                    y="-36"
                    textAnchor="middle"
                    fill={node.color}
                    className="font-mono text-[8px] font-bold uppercase tracking-wider animate-pulse select-none pointer-events-none"
                  >
                    {node.status}
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
export default AgentNetworkGraph;
