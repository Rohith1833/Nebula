'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/uiStore';
import { X, Volume2, VolumeX } from 'lucide-react';
import { sound } from '@/lib/sound';

export const SettingsDrawer: React.FC = () => {
  const { 
    isSettingsOpen, 
    toggleSettings, 
    isSoundEnabled, 
    setSoundEnabled, 
    soundVolume, 
    setSoundVolume 
  } = useUIStore();

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    sound.setMute(!enabled);
    sound.playClick();
  };

  return (
    <AnimatePresence>
      {isSettingsOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={toggleSettings}
            className="fixed inset-0 bg-void z-[130]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 w-[280px] bg-obsidian border-l border-smoke p-6 z-[140] flex flex-col gap-6 select-none text-bone"
          >
            <div className="flex items-center justify-between border-b border-smoke pb-4">
              <span className="font-display text-[18px] tracking-wider uppercase mt-0.5">SYSTEM SETTINGS</span>
              <button onClick={toggleSettings} className="text-ghost hover:text-bone transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Audio Settings */}
            <div className="flex flex-col gap-3">
              <span className="font-condensed text-[9px] tracking-widest text-ghost uppercase">AUDIO CHROME</span>
              <div className="flex items-center justify-between">
                <span className="font-body text-xs">Sound Effects</span>
                <button
                  onClick={() => handleSoundToggle(!isSoundEnabled)}
                  className={`w-10 h-5 border flex items-center p-0.5 transition-colors ${
                    isSoundEnabled ? 'border-amber bg-amber/15 justify-end' : 'border-smoke justify-start'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 bg-bone ${isSoundEnabled ? 'bg-amber' : ''}`} />
                </button>
              </div>

              {isSoundEnabled && (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] text-ghost">
                    <span>Volume</span>
                    <span>{Math.round(soundVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundVolume}
                    onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
                    className="w-full accent-amber bg-smoke h-[2px] rounded-none outline-none appearance-none"
                  />
                </div>
              )}
            </div>

            {/* Demo configs */}
            <div className="flex flex-col gap-4">
              <span className="font-condensed text-[9px] tracking-widest text-ghost uppercase">DEMO UTILITIES</span>
              
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-body text-xs">Skip Intro Sequence</span>
                <input 
                  type="checkbox" 
                  className="rounded-none border-smoke bg-transparent text-amber focus:ring-0" 
                  defaultChecked
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-body text-xs">Auto-Simulate on Load</span>
                <input 
                  type="checkbox" 
                  className="rounded-none border-smoke bg-transparent text-amber focus:ring-0"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="font-body text-xs text-fog">Telemetry Refresh Rate</span>
                <select className="bg-carbon border border-smoke text-xs text-bone px-2 py-1.5 focus:outline-none focus:border-amber rounded-none uppercase font-condensed">
                  <option>1 Second (Inference)</option>
                  <option>2 Seconds</option>
                  <option>5 Seconds</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-body text-xs text-fog">Webhook Alert URL</span>
                <input
                  type="text"
                  placeholder="HTTP://LOCALHOST..."
                  className="bg-carbon border border-smoke text-xs text-bone px-2.5 py-1.5 placeholder:text-ghost focus:outline-none focus:border-amber rounded-none uppercase font-data"
                />
              </div>
            </div>

            {/* Theme Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-condensed text-[9px] tracking-widest text-ghost uppercase">THEME</span>
              <div className="grid grid-cols-2 gap-2">
                <button className="border border-amber text-amber bg-amber/10 py-2 font-condensed text-[10px] tracking-wider uppercase text-center">
                  VOID (DEFAULT)
                </button>
                <button className="border border-smoke text-ghost hover:border-ghost hover:text-bone py-2 font-condensed text-[10px] tracking-wider uppercase text-center">
                  DUSK
                </button>
              </div>
            </div>

            <div className="mt-auto text-center border-t border-smoke pt-4">
              <span className="font-condensed text-[9px] text-ghost/50 uppercase tracking-widest">
                NEBULA SETTINGS DRAWER v1.0
              </span>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default SettingsDrawer;
