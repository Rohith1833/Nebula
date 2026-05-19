import React from 'react';
import { motion } from 'framer-motion';
import { useQueryStore } from '@/store/queryStore';
import { Terminal } from 'lucide-react';

export const QueryDisplay: React.FC = () => {
  const { currentQuery, isProcessing } = useQueryStore();

  return (
    <div className="w-full bg-cosmic-charcoal/85 border border-cosmic-violet/20 p-5 rounded-lg relative overflow-hidden shadow-2xl select-none">
      
      {/* Laser scan lines */}
      {isProcessing && (
        <motion.div
          className="absolute inset-x-0 h-[1.5px] bg-cosmic-gold opacity-65 shadow-glow"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Cosmic background particles */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="flex gap-4 items-start relative z-10">
        <div className="p-2 rounded bg-cosmic-black border border-cosmic-violet/30 text-cosmic-gold">
          <Terminal size={18} />
        </div>
        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          <span className="font-mono text-[9px] font-bold text-cosmic-dust tracking-widest uppercase">
            {isProcessing ? 'SCANNING SWARM MATRICES' : 'SYSTEM SHELL TERMINAL'}
          </span>
          
          <div className="min-h-[48px] flex items-center">
            {currentQuery ? (
              <p className="font-mono text-xs md:text-sm font-bold text-cosmic-white leading-relaxed tracking-wide select-text">
                {currentQuery}
                {isProcessing && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-1.5 h-4 ml-1 bg-cosmic-gold"
                  />
                )}
              </p>
            ) : (
              <p className="font-mono text-xs md:text-sm text-cosmic-dust italic select-none">
                System standby. Submit a command or use the prefilled suggestions drawer...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default QueryDisplay;
