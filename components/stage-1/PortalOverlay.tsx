import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '../core/Button';
import { H1, Body } from '../core/Typography';
import { ArrowRight, CircleDot } from 'lucide-react';

export const PortalOverlay: React.FC = () => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-between py-16 px-6 z-10 text-center select-none pointer-events-none">
      {/* Upper header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-2"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cosmic-gold animate-pulse" />
        <span className="font-mono text-[10px] tracking-[0.25em] text-cosmic-silver uppercase">
          SWARMCORE // SYSTEM_LAUNCH_SECURE
        </span>
      </motion.div>

      {/* Main hero brand (middle overlays) */}
      <div className="flex flex-col items-center max-w-xl pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-cosmic-gold uppercase mb-2 block font-semibold">
            WELCOME
          </span>
          <H1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-widest text-cosmic-white leading-tight">
            AGENT{' '}
            <span className="text-cosmic-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
              NEBULA
            </span>
          </H1>
          <span className="font-accent italic text-lg md:text-xl text-cosmic-silver/90 mt-2 block tracking-wide">
            At Your Service
          </span>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-4"
        >
          <Body className="text-cosmic-silver font-heading text-sm md:text-base leading-relaxed tracking-wide">
            A three-stage journey through cosmic swarm intelligence. Interact with the sentient core,
            zoom through galactic orbits, and coordinate the specialists.
          </Body>
        </motion.div>

        {/* CTA Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8"
        >
          <Link href="/stage-2">
            <Button
              variant="primary"
              size="lg"
              className="px-10 py-4 shadow-glow hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] border border-cosmic-gold/50 text-cosmic-gold bg-transparent font-display uppercase tracking-widest text-xs flex items-center gap-2 group transition-all"
            >
              <span>Enter the Nebula</span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Bottom status scroll guide */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.0, duration: 1.0 }}
        className="flex flex-col items-center gap-1.5 text-[9px] font-mono tracking-widest text-cosmic-dust"
      >
        <span className="uppercase">AWAITING CONNECTION HYPER-DRIVE</span>
        <CircleDot size={12} className="animate-bounce mt-1 text-cosmic-gold" />
      </motion.div>
    </div>
  );
};
export default PortalOverlay;
