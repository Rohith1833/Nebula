import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, HelpCircle } from 'lucide-react';
import { useQueryStore } from '@/store/queryStore';
import { useUIStore } from '@/store/uiStore';

interface VoiceInputProps {
  onSubmitQuery: (queryText: string) => void;
}

const DEMO_PROMPTS = [
  'Run network port security scan on PostgreSQL servers',
  'Aggregate Q1 operational costs and isolate database hosting spikes',
  'Verify server compliance indices and audit active admin SSH rules',
];

export const VoiceInput: React.FC<VoiceInputProps> = ({ onSubmitQuery }) => {
  const { isProcessing, currentQuery, setCurrentQuery } = useQueryStore();
  const { pushNotification } = useUIStore();
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('Standby. Click mic to speak.');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const listeningTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startListening = () => {
    setIsListening(true);
    setVoiceText('System listening... Speak now.');
    pushNotification('Microphone stream initialized', 'info');

    // Simulate speech detection and transcript completion after 3.2 seconds
    listeningTimeoutRef.current = setTimeout(() => {
      // Pick a random cool demo prompt
      const randomPrompt = DEMO_PROMPTS[Math.floor(Math.random() * DEMO_PROMPTS.length)];
      setCurrentQuery(randomPrompt);
      setVoiceText('Transcript processed.');
      setIsListening(false);
      pushNotification('Voice transcript processed successfully', 'success');
      
      // Auto-submit the synthesized query!
      onSubmitQuery(randomPrompt);
    }, 3200);
  };

  const stopListening = () => {
    if (listeningTimeoutRef.current) {
      clearTimeout(listeningTimeoutRef.current);
    }
    setIsListening(false);
    setVoiceText('Voice connection terminated.');
    pushNotification('Microphone stream closed', 'warning');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuery.trim() || isProcessing) return;
    onSubmitQuery(currentQuery);
  };

  useEffect(() => {
    return () => {
      if (listeningTimeoutRef.current) clearTimeout(listeningTimeoutRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col gap-3 w-full bg-cosmic-charcoal/40 p-4 border border-cosmic-violet/20 rounded-lg backdrop-blur-sm relative overflow-hidden select-none">
      
      {/* Dynamic ambient grid overlay behind the microphone */}
      <div className="absolute inset-0 radial-space-purple opacity-40 pointer-events-none" />

      {/* Voice wave feedback area */}
      <div className="flex items-center gap-4 relative z-10">
        <div className="relative">
          
          {/* Micro ripples */}
          <AnimatePresence>
            {isListening && (
              <>
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border border-cosmic-gold"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: [1, 2.2], opacity: [0.8, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 2.2,
                      delay: i * 0.4,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={isListening ? stopListening : startListening}
            disabled={isProcessing}
            className={`w-14 h-14 rounded-full border flex items-center justify-center relative z-10 transition-all duration-300 ${
              isListening
                ? 'bg-cosmic-magenta/30 border-cosmic-magenta text-cosmic-white hover:bg-cosmic-magenta/40'
                : 'bg-cosmic-black border-cosmic-violet/40 hover:border-cosmic-gold hover:text-cosmic-gold'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            {isListening ? (
              <MicOff size={22} className="animate-pulse" />
            ) : (
              <Mic size={22} className="hover:scale-105 transition-transform" />
            )}
          </button>
        </div>

        {/* Waveform graphic visualization */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          <span className="font-mono text-[9px] font-bold text-cosmic-gold uppercase tracking-widest">
            {isListening ? 'VOICE CONSOLE ACTIVE' : 'VOICE STREAM READY'}
          </span>
          
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-cosmic-silver truncate max-w-[280px]">
              {isListening ? 'Vocal input stream open...' : voiceText}
            </span>

            {/* Rhythmic equalizer waves */}
            {isListening && (
              <div className="flex items-end gap-[3px] h-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((bar) => {
                  const randomHeight = Math.floor(Math.random() * 10) + 6;
                  const randomDelay = Math.random() * 0.8;
                  return (
                    <motion.div
                      key={bar}
                      className="w-[2px] bg-cosmic-gold rounded-full"
                      animate={{ height: [4, randomHeight, 4] }}
                      transition={{
                        duration: 0.6 + Math.random() * 0.4,
                        repeat: Infinity,
                        delay: randomDelay,
                      }}
                      style={{ height: '4px' }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="p-1.5 rounded border border-cosmic-violet/40 text-cosmic-silver hover:text-cosmic-gold hover:border-cosmic-gold/40 transition-colors"
          title="Show Suggestions"
        >
          <HelpCircle size={16} />
        </button>
      </div>

      {/* Manual Input Terminal */}
      <form onSubmit={handleManualSubmit} className="flex gap-2 relative z-10 pt-2 border-t border-cosmic-violet/15">
        <input
          type="text"
          value={currentQuery}
          onChange={(e) => setCurrentQuery(e.target.value)}
          disabled={isProcessing || isListening}
          placeholder="Enter shell command query or click mic above to speak..."
          className="flex-1 bg-cosmic-black border border-cosmic-violet/30 hover:border-cosmic-violet/60 focus:border-cosmic-gold rounded px-4 py-2 text-xs font-mono text-cosmic-white placeholder-cosmic-dust focus:outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={!currentQuery.trim() || isProcessing || isListening}
          className="bg-cosmic-gold/10 border border-cosmic-gold/40 hover:border-cosmic-gold text-cosmic-gold hover:text-cosmic-white px-4 rounded flex items-center justify-center gap-1.5 text-[10px] font-semibold font-mono tracking-wider disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
        >
          <span>SEND</span>
          <Send size={12} />
        </button>
      </form>

      {/* Demo Suggestion Pills */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col gap-2 pt-2 border-t border-cosmic-violet/15 overflow-hidden relative z-10"
          >
            <span className="font-mono text-[9px] text-cosmic-dust uppercase font-bold tracking-wider">
              SWARM CORE SUGGESTED COMMANDS:
            </span>
            <div className="flex flex-col gap-1.5">
              {DEMO_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setCurrentQuery(prompt);
                    setShowSuggestions(false);
                    pushNotification('Command prefilled. Submit or speak.', 'info');
                  }}
                  className="text-left font-mono text-[10px] text-cosmic-silver hover:text-cosmic-gold bg-cosmic-black/60 hover:bg-cosmic-purple/10 border border-cosmic-violet/20 hover:border-cosmic-gold/30 rounded px-2.5 py-1.5 transition-all"
                >
                  &gt; {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default VoiceInput;
