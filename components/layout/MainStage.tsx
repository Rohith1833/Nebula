import React from 'react';
import QueryDisplay from '../interaction/QueryDisplay';
import AgentNetworkGraph from '../visualization/AgentNetworkGraph';
import VoiceInput from '../interaction/VoiceInput';
import AgentActivityFeed from '../interaction/AgentActivityFeed';

interface MainStageProps {
  onSubmitQuery: (queryText: string) => void;
}

export const MainStage: React.FC<MainStageProps> = ({ onSubmitQuery }) => {
  return (
    <div className="flex flex-col gap-4 h-full select-none">
      
      {/* 1. Monospace Query Terminal Display */}
      <QueryDisplay />

      {/* 2. Interactive SVG Constellation Swarm Graph */}
      <div className="flex-1 min-h-[300px] flex items-center justify-center bg-cosmic-charcoal/30 border border-cosmic-violet/25 rounded-lg relative backdrop-blur-sm overflow-hidden">
        
        {/* Subtle stardust space grid background */}
        <div className="absolute inset-0 cosmic-grid opacity-30 pointer-events-none" />
        
        {/* Cinematic telemetry details */}
        <div className="absolute top-3.5 left-4 text-[9px] font-mono text-cosmic-dust select-none uppercase tracking-wider">
          SYSTEM_GRID: ACTIVE [IPC: COOP_OK]
        </div>
        <div className="absolute top-3.5 right-4 text-[9px] font-mono text-cosmic-dust select-none uppercase tracking-wider">
          GALACTIC_COORD: (45.892, -122.391)
        </div>
        <div className="absolute bottom-3.5 left-4 text-[9px] font-mono text-cosmic-dust select-none uppercase tracking-wider">
          SHIELD LEVEL: MAXIMUM SECURE
        </div>

        <AgentNetworkGraph />
      </div>

      {/* 3. Voice Waveform ripples & input */}
      <VoiceInput onSubmitQuery={onSubmitQuery} />

      {/* 4. Real-time scrolling Activity Feed log */}
      <AgentActivityFeed />
    </div>
  );
};
export default MainStage;
