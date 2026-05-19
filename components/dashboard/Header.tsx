'use client';

import React from 'react';
import { Hexagon, Settings, Volume2, VolumeX, User } from 'lucide-react';
import { useIncidentStore } from '@/store/incidentStore';
import { useUIStore } from '@/store/uiStore';

export const Header: React.FC = () => {
  const { currentIncident, isSimulating } = useIncidentStore();
  const { isSoundEnabled, setSoundEnabled, toggleSettings, toggleSwarmMap } = useUIStore();

  const isNominal = !currentIncident || (currentIncident && !isSimulating);

  return (
    <header className="fixed top-0 left-0 right-0 h-[48px] bg-obsidian border-b border-smoke px-4 flex items-center justify-between z-40 select-none">
      
      {/* LEFT */}
      <div className="flex items-center gap-2">
        <Hexagon size={18} className="text-bone" strokeWidth={1.5} />
        <span className="font-display text-[16px] tracking-[0.12em] text-bone mt-0.5">
          NEBULA
        </span>
      </div>

      {/* CENTER */}
      <div className="flex items-center gap-2">
        <span className={`text-[10px] ${isNominal ? 'text-gold' : 'text-crimson animate-pulse-slow'}`}>
          ◉
        </span>
        <span className="font-condensed text-[11px] tracking-[0.2em] text-ghost uppercase mt-0.5">
          {isNominal ? 'ALL SYSTEMS NOMINAL' : 'INCIDENT ACTIVE'}
        </span>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4 text-ghost">
        <button 
          onClick={toggleSwarmMap}
          className="font-condensed text-[10px] tracking-wider border border-smoke px-2 py-0.5 hover:border-ghost hover:text-bone transition-colors"
        >
          SWARM MAP
        </button>
        <button 
          onClick={() => setSoundEnabled(!isSoundEnabled)} 
          className="hover:text-bone transition-colors"
        >
          {isSoundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button onClick={toggleSettings} className="hover:text-bone transition-colors">
          <Settings size={16} />
        </button>
        <div className="w-6 h-6 rounded-full border border-smoke flex items-center justify-center bg-carbon ml-2 cursor-pointer hover:border-ghost transition-colors">
          <User size={12} className="text-ghost" />
        </div>
      </div>
    </header>
  );
};
export default Header;
