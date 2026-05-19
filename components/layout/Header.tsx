import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Activity, Settings, LayoutGrid } from 'lucide-react';
import { StatusIndicator } from '../visualization/StatusIndicator';
import { CommandPalette } from '../interaction/CommandPalette';
import { useAgentStore } from '@/store/agentStore';
import { useQueryStore } from '@/store/queryStore';
import { useUIStore } from '@/store/uiStore';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { agents } = useAgentStore();
  const { isProcessing } = useQueryStore();

  const isDashboard = pathname === '/dashboard';
  const activeCount = agents.filter((a) => a.status !== 'idle').length;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-40 bg-[#0A0E27]/85 backdrop-blur-md border-b border-cosmic-violet/20 px-4 md:px-6 flex items-center justify-between select-none">
      
      {/* Brand Logo & Version Info */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded bg-cosmic-gold/10 border border-cosmic-gold/40 text-cosmic-gold group-hover:border-cosmic-gold transition-colors shadow-glow">
            <Bot size={20} className="group-hover:scale-105 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm md:text-base font-bold text-cosmic-white tracking-widest leading-none">
              AGENT NEBULA
            </span>
            <span className="font-mono text-[9px] text-cosmic-gold font-bold tracking-tight mt-1">
              [NEBULA.OS_V4.1.0]
            </span>
          </div>
        </Link>
      </div>

      {/* Real-time Status Center (Dashboard specific) */}
      {isDashboard && (
        <div className="hidden lg:flex items-center gap-6">
          <StatusIndicator
            status={isProcessing ? 'warning' : 'online'}
            label={isProcessing ? `Swarm active (${activeCount} Specialist Nodes Working)` : 'Swarm Standby • Diagnostics Clear'}
          />

          <div className="h-4 w-[1px] bg-cosmic-violet/20" />

          {/* Active nodes indicator */}
          <div className="flex items-center gap-2 select-none">
            <span className="font-mono text-[9px] text-cosmic-dust uppercase font-bold tracking-wider">
              SWARM NODE MATRIX:
            </span>
            <div className="flex items-center gap-1">
              {agents.map((agent) => (
                <span
                  key={agent.id}
                  title={`${agent.name}: ${agent.status}`}
                  className="w-1.5 h-1.5 rounded-full border transition-all duration-300"
                  style={{
                    backgroundColor: agent.status !== 'idle' ? agent.color : 'transparent',
                    borderColor: agent.status !== 'idle' ? agent.color : '#4A5568',
                    boxShadow: agent.status !== 'idle' ? `0 0 6px ${agent.color}` : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Controls & Navigation Links */}
      <div className="flex items-center gap-3">
        {isDashboard ? (
          <>
            <Link
              href="/stage-2"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-cosmic-violet/40 text-[10px] font-semibold text-cosmic-silver hover:text-cosmic-white hover:border-cosmic-gold/50 bg-cosmic-purple/10 transition-all font-mono"
            >
              <LayoutGrid size={13} />
              <span>GALAXY MAP</span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-cosmic-violet/40 text-[10px] font-semibold text-cosmic-silver hover:text-cosmic-white hover:border-cosmic-gold/50 bg-cosmic-purple/10 transition-all font-mono"
            >
              <Bot size={13} />
              <span>ENTRY PORTAL</span>
            </Link>
          </>
        ) : (
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 px-4 py-2 rounded border border-cosmic-gold/50 text-[10px] font-semibold text-cosmic-gold hover:text-cosmic-white hover:border-cosmic-gold bg-transparent transition-all font-mono shadow-glow"
          >
            <Activity size={14} />
            <span>LAUNCH CONSOLE</span>
          </Link>
        )}

        {isDashboard && <CommandPalette />}

        {/* Global Settings Trigger */}
        <button
          type="button"
          className="p-2 rounded border border-cosmic-violet/30 bg-cosmic-charcoal/40 text-cosmic-silver hover:text-cosmic-gold hover:border-cosmic-gold/40 transition-colors"
          title="Swarm Core Config"
          onClick={() => {
            useUIStore.getState().pushNotification('Swarm configurations synced with local terminal cache', 'success');
          }}
        >
          <Settings size={16} />
        </button>
      </div>
    </header>
  );
};
export default Header;
