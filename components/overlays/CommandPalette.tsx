'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/uiStore';
import { useIncidentStore } from '@/store/incidentStore';
import { useAgentStore } from '@/store/agentStore';
import { Search, Activity, Terminal, Settings as SettingsIcon, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const CommandPalette: React.FC = () => {
  const { isCommandPaletteOpen, toggleCommandPalette, toggleSettings } = useUIStore();
  const { incidents, setSimulating, setCurrentIncident, resetIncident } = useIncidentStore();
  const { agents } = useAgentStore();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Focus input when opened
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isCommandPaletteOpen]);

  // Global listener for CMD+K / CTRL+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleCommandPalette]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        toggleCommandPalette();
      }
    };
    if (isCommandPaletteOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCommandPaletteOpen, toggleCommandPalette]);

  // Gather items
  const items = [
    {
      id: 'sim',
      label: 'Simulate Incident (DDoS Attack)',
      section: 'Quick Actions',
      icon: Play,
      action: () => {
        resetIncident();
        setSimulating(true);
        setCurrentIncident({
          id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'DDoS Attack',
          severity: 'CRITICAL',
          detectedAt: new Date().toLocaleTimeString(),
          elapsed: '00:00',
          slaLimit: 30,
        });
      }
    },
    {
      id: 'settings',
      label: 'Open Settings Console',
      section: 'Quick Actions',
      icon: SettingsIcon,
      action: () => {
        toggleSettings();
      }
    },
    ...agents.map(a => ({
      id: `agent-${a.id}`,
      label: `Inspect Swarm Node: ${a.name}`,
      section: 'Agent Status',
      icon: Activity,
      action: () => {
        router.push('/dashboard');
      }
    })),
    ...incidents.slice(0, 3).map(inc => ({
      id: `inc-${inc.id}`,
      label: `Open Deep Incident Report: ${inc.id} (${inc.type})`,
      section: 'Recent Incidents',
      icon: Terminal,
      action: () => {
        router.push(`/incident/${inc.id}`);
      }
    }))
  ];

  const filtered = items.filter(item => 
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.section.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard navigation
  useEffect(() => {
    const handleNav = (e: KeyboardEvent) => {
      if (!isCommandPaletteOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
          toggleCommandPalette();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        toggleCommandPalette();
      }
    };
    window.addEventListener('keydown', handleNav);
    return () => window.removeEventListener('keydown', handleNav);
  }, [isCommandPaletteOpen, selectedIndex, filtered, toggleCommandPalette]);

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-void/95 backdrop-blur-[2px] z-[150] flex items-start justify-center pt-[15vh] px-4 selection:bg-amber selection:text-void"
        >
          <div 
            ref={containerRef}
            className="w-full max-w-[640px] bg-obsidian border border-smoke flex flex-col max-h-[50vh] overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-smoke h-[54px] gap-3">
              <Search className="text-ghost flex-shrink-0" size={18} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="SEARCH COMMAND PALETTE..."
                className="w-full bg-transparent border-0 outline-none text-bone font-condensed tracking-wider text-[20px] placeholder:text-ghost focus:ring-0 placeholder:font-display uppercase"
              />
              <span className="font-condensed text-[10px] text-ghost border border-smoke px-1.5 py-0.5 select-none">
                ESC
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 flex flex-col">
              {filtered.length === 0 ? (
                <div className="py-8 text-center">
                  <span className="font-editorial text-[14px] text-ghost italic">No matching procedures.</span>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSel = idx === selectedIndex;
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        item.action();
                        toggleCommandPalette();
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 cursor-pointer border transition-colors ${
                        isSel 
                          ? 'bg-smoke border-amber text-amber' 
                          : 'bg-transparent border-transparent text-fog hover:bg-carbon hover:text-bone'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={14} className={isSel ? 'text-amber' : 'text-ghost'} />
                        <span className="font-body text-xs">{item.label}</span>
                      </div>
                      <span className="font-condensed text-[9px] tracking-wider text-ghost uppercase">
                        {item.section}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default CommandPalette;
