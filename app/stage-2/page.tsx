'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { StarField } from '@/components/stage-1/StarField';
import { useAgentStore, Agent } from '@/store/agentStore';
import { Button } from '@/components/core/Button';
import { H2, H3, Body, Label, Muted, Code } from '@/components/core/Typography';
import * as Lucide from 'lucide-react';

const PlanetVisuals: Record<string, { desc: string; icon: any; scale: number; details: string[] }> = {
  planner: {
    desc: 'An authoritative Saturn-like giant encircled by glowing cosmic orchestration rings.',
    icon: Lucide.Orbit,
    scale: 1.4,
    details: ['Recursive Task Decomposition', 'Dynamic LLM Routing', 'Heuristic Dependency Graphing'],
  },
  memory: {
    desc: 'A dense bronze-copper planet containing deep similarity nodes and episodic cache databases.',
    icon: Lucide.Brain,
    scale: 1.1,
    details: ['Postgres PGVector indices', 'Semantic Similarity Matching', 'Pinecone Episodic Context Tables'],
  },
  search: {
    desc: 'A crystal-teal core designed to sweep live APIs and web documents across the stellar grid.',
    icon: Lucide.Globe,
    scale: 1.0,
    details: ['Google Custom API Indexing', 'Raw HTML Scraping Modules', 'Exa Semantics Parser'],
  },
  executor: {
    desc: 'A boiling, energetic molten-gold planet executing computational subshell scripts within sandbox pods.',
    icon: Lucide.Zap,
    scale: 1.25,
    details: ['Sandboxed Docker Runtimes', 'NodeVM Subshells', 'Python VM Interpreters'],
  },
  validator: {
    desc: 'A precise, solid silver planet defending the swarm against hallucination vulnerabilities.',
    icon: Lucide.ShieldCheck,
    scale: 1.15,
    details: ['Hallucination Guardrails Schema', 'Pydantic Structured Verification', 'Policy Regression Filters'],
  },
  voice: {
    desc: 'An ethereal violet-shimmering gas planet echoing synthetic vocal patterns along the IPC wave lines.',
    icon: Lucide.Mic,
    scale: 1.05,
    details: ['Web Speech Vocalizer Engine', 'WaveNet frequency sweeps', 'Audio equalized ripples'],
  },
};

export default function GalacticNavigationPage() {
  const { agents } = useAgentStore();
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [rotationTime, setRotationTime] = useState(0);

  // Slowly advance planet orbits
  useEffect(() => {
    const interval = setInterval(() => {
      setRotationTime((prev) => prev + 0.5);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);
  const selectedVisual = selectedAgent ? PlanetVisuals[selectedAgent.id] : null;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0A0E27] font-body text-cosmic-white select-none">
      {/* 1. Deep Twinkling Star backdrop */}
      <StarField />

      {/* Realistic Nebula background clouds (parallax) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cosmic-purple/20 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-cosmic-magenta/10 to-cosmic-teal/10 rounded-full blur-[100px] pointer-events-none animate-cosmic-pulse z-0" />
      
      {/* 2. Top Navigation Overlay */}
      <div className="absolute top-0 left-0 right-0 h-20 px-6 flex items-center justify-between z-20 border-b border-cosmic-violet/20 bg-[#0A0E27]/40 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 group pointer-events-auto">
          <Lucide.Sparkles className="text-cosmic-gold group-hover:scale-110 transition-transform" size={16} />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cosmic-silver">
            GALAXY_OS // STAGE_2
          </span>
        </Link>

        {/* Activate Control Room CTA */}
        <Link href="/dashboard" className="pointer-events-auto">
          <Button
            variant="primary"
            className="px-6 py-2.5 shadow-glow hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] border border-cosmic-gold text-cosmic-gold bg-transparent font-display uppercase tracking-widest text-[10px] flex items-center gap-1.5 transition-all"
          >
            <span>Activate Control Room</span>
            <Lucide.ArrowUpRight size={12} />
          </Button>
        </Link>
      </div>

      {/* 3. Galactic Orbit Interactive Area */}
      <div className="w-full h-full flex items-center justify-center p-6 relative z-10">
        <div className="relative w-[340px] h-[340px] md:w-[600px] md:h-[600px] flex items-center justify-center">
          
          {/* Swarm Solar Center Core */}
          <div className="absolute w-12 h-12 bg-gradient-to-r from-cosmic-gold to-cosmic-magenta rounded-full filter drop-shadow-[0_0_20px_#D4AF37] flex items-center justify-center z-10">
            <Lucide.Sparkles size={14} className="text-cosmic-black animate-spin" style={{ animationDuration: '10s' }} />
          </div>

          {/* Render orbits and planets */}
          {agents.map((agent, i) => {
            const indexMultiplier = i + 1;
            const orbitRadius = indexMultiplier * 45 + 30; // Ring diameter
            const speed = (0.02 / indexMultiplier) * (selectedAgentId === agent.id ? 0.35 : 1); // Rotates slower when focused
            const angle = rotationTime * speed + (i * (Math.PI / 3));

            // Planet coordinates
            const x = Math.cos(angle) * orbitRadius;
            const y = Math.sin(angle) * orbitRadius;

            const isSelected = selectedAgentId === agent.id;

            return (
              <React.Fragment key={agent.id}>
                {/* Orbit Dotted Ring */}
                <svg className="absolute w-full h-full pointer-events-none" style={{ transform: 'rotateX(55deg) rotateY(-20deg)' }}>
                  <ellipse
                    cx="300"
                    cy="300"
                    rx={orbitRadius}
                    ry={orbitRadius * 0.7}
                    fill="none"
                    stroke={isSelected ? '#D4AF37' : 'rgba(107, 63, 160, 0.25)'}
                    strokeWidth={isSelected ? '1.5' : '1'}
                    strokeDasharray={isSelected ? '0' : '4 6'}
                    className="transition-all duration-300"
                  />
                </svg>

                {/* Interactive Planet Entity */}
                <div
                  onClick={() => setSelectedAgentId(isSelected ? null : agent.id)}
                  className="absolute cursor-pointer group flex flex-col items-center pointer-events-auto"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    zIndex: isSelected ? 30 : 20,
                  }}
                >
                  {/* Planet body container */}
                  <div className="relative flex items-center justify-center">
                    
                    {/* Ring render for Planner */}
                    {agent.id === 'planner' && (
                      <div className="absolute w-12 h-4 border-[1.5px] border-cosmic-gold/70 rounded-full rotate-12 group-hover:scale-110 transition-transform pointer-events-none" />
                    )}

                    {/* Precise visual indicators for Validator silver rings */}
                    {agent.id === 'validator' && (
                      <div className="absolute w-9 h-9 border border-cosmic-silver/30 rounded-full animate-ping pointer-events-none" />
                    )}

                    {/* Planet Circle sphere */}
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-500 shadow-lg"
                      style={{
                        backgroundColor: agent.color,
                        borderColor: isSelected ? '#D4AF37' : 'rgba(255, 255, 255, 0.2)',
                        boxShadow: isSelected 
                          ? `0 0 25px ${agent.color}, 0 0 10px #D4AF37` 
                          : `0 0 12px ${agent.color}40`,
                        transform: isSelected ? 'scale(1.25)' : 'scale(1)',
                      }}
                    >
                      {/* Planet core spot */}
                      <div className="w-1.5 h-1.5 rounded-full bg-cosmic-black/40 animate-pulse" />
                    </div>
                  </div>

                  {/* Planet floating tag */}
                  <span
                    className={`mt-2 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border transition-all ${
                      isSelected
                        ? 'border-cosmic-gold text-cosmic-gold bg-cosmic-purple/80'
                        : 'border-transparent text-cosmic-silver hover:text-cosmic-white'
                    }`}
                  >
                    {agent.name.split(' ')[0]}
                  </span>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 4. Planetary Detail Panel (Right Sidebar overlay) */}
      <AnimatePresence>
        {selectedAgent && selectedVisual && (
          <motion.div
            initial={{ opacity: 0, x: 320 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 320 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="absolute top-20 right-0 bottom-0 w-full sm:w-[360px] bg-cosmic-charcoal/95 border-l border-cosmic-violet/30 glass-panel p-6 z-20 flex flex-col justify-between select-text"
          >
            {/* Header identity */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-cosmic-violet/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className="p-2 rounded border"
                    style={{
                      borderColor: selectedAgent.color,
                      background: `${selectedAgent.color}10`,
                    }}
                  >
                    {React.createElement(selectedVisual.icon, {
                      size: 16,
                      style: { color: selectedAgent.color },
                    })}
                  </div>
                  <div>
                    <H3 className="font-accent font-semibold text-cosmic-gold text-base">
                      {selectedAgent.name}
                    </H3>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-cosmic-silver">
                      {selectedAgent.role}
                    </span>
                  </div>
                </div>
                
                {/* Dismiss X button */}
                <button
                  onClick={() => setSelectedAgentId(null)}
                  className="p-1 rounded text-cosmic-silver hover:text-cosmic-white border border-transparent hover:border-cosmic-violet/30 hover:bg-cosmic-purple/35 transition-all"
                >
                  <Lucide.X size={14} />
                </button>
              </div>

              {/* Status details */}
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-[10px] uppercase text-cosmic-dust">SYSTEM HEALTH:</span>
                <span className="font-space text-[10px] font-bold text-cosmic-gold uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cosmic-gold animate-ping" />
                  STANDBY_OK
                </span>
              </div>

              {/* Planet metaphor narrative */}
              <div className="flex flex-col gap-1.5">
                <Label className="text-[9px] text-cosmic-dust uppercase tracking-wider">Planetary Metaphor:</Label>
                <Body className="text-xs text-cosmic-silver leading-relaxed font-sans italic">
                  {selectedVisual.desc}
                </Body>
              </div>

              {/* Capabilities checklist */}
              <div className="flex flex-col gap-2 mt-2">
                <Label className="text-[9px] text-cosmic-dust uppercase tracking-wider">Episodic Sub-Modules:</Label>
                <div className="flex flex-col gap-2">
                  {selectedVisual.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-cosmic-purple/10 border border-cosmic-violet/10 rounded px-2.5 py-1.5">
                      <Lucide.Cpu size={11} style={{ color: selectedAgent.color }} />
                      <span className="font-mono text-[10px] text-cosmic-white">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Metrics & Launch */}
            <div className="flex flex-col gap-4 border-t border-cosmic-violet/20 pt-4">
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                <div className="p-2 bg-cosmic-purple/10 border border-cosmic-violet/15 rounded">
                  <span className="block text-[8px] text-cosmic-silver">ACCURACY</span>
                  <span className="block text-xs font-bold text-cosmic-white mt-0.5">{selectedAgent.successRate}%</span>
                </div>
                <div className="p-2 bg-cosmic-purple/10 border border-cosmic-violet/15 rounded">
                  <span className="block text-[8px] text-cosmic-silver">STANDBY LATENCY</span>
                  <span className="block text-xs font-bold text-cosmic-white mt-0.5">{selectedAgent.responseTime}ms</span>
                </div>
              </div>

              <Link href="/dashboard" className="w-full">
                <Button
                  variant="primary"
                  className="w-full py-2.5 font-display text-[10px] uppercase tracking-widest border border-cosmic-gold/50 text-cosmic-gold bg-transparent"
                >
                  <Lucide.Zap size={12} className="mr-1.5" />
                  Activate Node Chamber
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Region Cluster indicators inside background */}
      <div className="absolute bottom-6 left-6 text-[9px] font-mono text-cosmic-dust uppercase tracking-[0.2em] flex flex-col gap-1">
        <span>GALAXY_CLOCK: {rotationTime.toFixed(0)} CYCLES</span>
        <span>SECTOR: ORION_CLUSTER_E6</span>
      </div>
    </main>
  );
}
