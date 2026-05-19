import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, Cpu, RefreshCw, X } from 'lucide-react';
import { useAgentStore } from '@/store/agentStore';
import { useQueryStore } from '@/store/queryStore';
import { useUIStore } from '@/store/uiStore';

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { agents } = useAgentStore();
  const { setCurrentQuery } = useQueryStore();
  const { openModal, pushNotification } = useUIStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    {
      id: 'cmd-sec',
      name: 'Run database port security scan',
      category: 'Swarm Action',
      icon: Terminal,
      action: () => {
        setCurrentQuery('Run database port security scan');
        pushNotification('Security search query loaded. Submit to execute.', 'info');
        setIsOpen(false);
      },
    },
    {
      id: 'cmd-fin',
      name: 'Isolate ledger costing anomalies for Q1',
      category: 'Swarm Action',
      icon: Terminal,
      action: () => {
        setCurrentQuery('Isolate ledger costing anomalies for Q1');
        pushNotification('Finance search query loaded. Submit to execute.', 'info');
        setIsOpen(false);
      },
    },
    {
      id: 'cmd-reset',
      name: 'Reset all swarm agents to idle',
      category: 'System Configuration',
      icon: RefreshCw,
      action: () => {
        useAgentStore.getState().resetAllAgents();
        useQueryStore.getState().resetQueryState();
        pushNotification('Swarm node configurations reset to default.', 'warning');
        setIsOpen(false);
      },
    },
    ...agents.map((agent) => ({
      id: `cmd-agent-${agent.id}`,
      name: `View details for ${agent.name}`,
      category: 'Specialists HUD',
      icon: Cpu,
      action: () => {
        useAgentStore.getState().setActiveAgent(agent.id);
        openModal(agent.id);
        setIsOpen(false);
      },
    })),
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Keyboard Hint Chip in Main HUD */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded border border-ai-border/40 hover:border-sky-500/40 bg-slate-950/40 text-xs font-mono text-slate-400 hover:text-sky-400 transition-all select-none"
      >
        <span className="font-sans text-[10px] uppercase font-bold tracking-wider mr-1">CONSOLE HUD</span>
        <kbd className="bg-slate-900 border border-slate-700 px-1 py-0.5 rounded text-[10px]">CTRL</kbd>
        <span className="text-[10px]">+</span>
        <kbd className="bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded text-[10px]">K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg bg-[#0F172A] border border-ai-border/60 rounded-lg shadow-2xl overflow-hidden glass-panel"
            >
              {/* Search Bar Input */}
              <div className="flex items-center px-4 border-b border-ai-border/40 bg-slate-900/60">
                <Search size={16} className="text-ai-muted mr-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Type a command or filter agents..."
                  className="flex-1 bg-transparent py-3.5 text-sm font-sans text-slate-100 placeholder-slate-500 focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Commands List */}
              <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd) => {
                    const CmdIcon = cmd.icon;
                    return (
                      <button
                        key={cmd.id}
                        onClick={cmd.action}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded text-left text-xs text-slate-300 hover:text-white hover:bg-sky-950/20 border border-transparent hover:border-sky-500/20 transition-all font-sans group"
                      >
                        <div className="flex items-center gap-3">
                          <CmdIcon size={14} className="text-ai-muted group-hover:text-sky-400 transition-colors" />
                          <span>{cmd.name}</span>
                        </div>
                        <span className="font-space text-[9px] font-bold text-ai-muted group-hover:text-sky-400 uppercase tracking-widest bg-slate-950/60 border border-slate-800 px-2 py-0.5 rounded">
                          {cmd.category}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="py-8 text-center text-xs text-slate-500 font-mono uppercase tracking-widest">
                    No matching commands found
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-ai-border/30 bg-slate-950 text-[10px] font-mono text-ai-muted select-none">
                <span>PRESS ESC TO CLOSE</span>
                <span>↑↓ TO NAVIGATE • ENTER TO SELECT</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
export default CommandPalette;
