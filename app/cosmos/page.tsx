'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const CosmicNebula = dynamic(() => import('@/components/three/CosmicNebula'), { ssr: false });

const AGENT_PILLS = [
  { label: 'MONITORING', symbol: '◉' },
  { label: 'DETECTION', symbol: '◈' },
  { label: 'ROOT CAUSE', symbol: '◎' },
  { label: 'VALIDATOR', symbol: '◆' },
  { label: 'RESPONSE', symbol: '◇' },
  { label: 'ORCHESTRATOR', symbol: '⬡' },
];

export default function CosmosPage() {
  const router = useRouter();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 1500); // Eyebrow
    const t2 = setTimeout(() => setStage(2), 2200); // Main Text (SYSTEM ONLINE)
    const t3 = setTimeout(() => setStage(3), 3500); // Pills
    const t4 = setTimeout(() => setStage(4), 5000); // Button

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleInitialize = () => {
    router.push('/dashboard');
  };

  const systemOnlineText = "SYSTEM ONLINE";

  return (
    <main className="min-h-screen bg-void relative overflow-hidden select-none">
      
      {/* 3D Background */}
      <CosmicNebula />

      {/* HTML Overlays */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 pointer-events-none">
        
        {/* Eyebrow */}
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-4"
            >
              <span className="font-condensed text-[10px] tracking-[0.35em] text-fog uppercase">
                NEBULA INCIDENT RESPONSE SWARM
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Text: SYSTEM ONLINE with letter-by-letter stagger */}
        <div className="h-[90px] mb-8 overflow-hidden flex justify-center items-center">
          <AnimatePresence>
            {stage >= 2 && (
              <h1 className="font-display text-6xl md:text-[84px] tracking-[0.1em] text-bone leading-none flex">
                {systemOnlineText.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.06,
                      ease: "easeOut"
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>
            )}
          </AnimatePresence>
        </div>

        {/* Pills */}
        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mb-12">
          {stage >= 3 && (
            <>
              {AGENT_PILLS.map((pill, index) => (
                <motion.div
                  key={pill.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="bg-carbon/80 border border-smoke px-3 py-1.5 flex items-center gap-2"
                >
                  <span className="text-gold text-[10px] animate-pulse-slow">
                    {pill.symbol}
                  </span>
                  <span className="font-condensed text-[10px] tracking-[0.15em] text-fog">
                    {pill.label}
                  </span>
                </motion.div>
              ))}
            </>
          )}
        </div>

        {/* Action Button */}
        <div className="pointer-events-auto">
          <AnimatePresence>
            {stage >= 4 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                onClick={handleInitialize}
                className="font-display text-[20px] tracking-[0.12em] text-amber border border-amber hover:bg-amber/10 px-10 py-3.5 transition-all shadow-glow-gold"
              >
                INITIALIZE SWARM →
              </motion.button>
            )}
          </AnimatePresence>
        </div>

      </div>

    </main>
  );
}
