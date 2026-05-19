'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';

// Load Three.js client-side only
const NebulaCharacter = dynamic(() => import('@/components/three/NebulaCharacter'), { ssr: false });

export default function IntroPage() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 2000); // NEBULA
    const t2 = setTimeout(() => setStage(2), 3200); // Subtitle
    const t3 = setTimeout(() => setStage(3), 4000); // Bottom right
    const t4 = setTimeout(() => setStage(4), 4500); // ENTER

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <main className="min-h-screen bg-void relative overflow-hidden select-none">
      
      {/* 3D Background */}
      <NebulaCharacter />

      {/* HTML Overlays */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-[20vh] z-10">
        
        <AnimatePresence>
          {stage >= 1 && (
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="font-display text-[72px] tracking-[0.2em] text-bone leading-none mb-2"
            >
              NEBULA
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 2 && (
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="font-editorial italic text-[18px] text-fog mb-12"
            >
              Autonomous Incident Intelligence
            </motion.h2>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1.0, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="font-condensed text-[13px] tracking-[0.35em] text-ghost">
                [ ENTER ]
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {stage >= 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute bottom-6 right-8 pointer-events-none z-10"
          >
            <span className="font-condensed text-[9px] tracking-[0.25em] text-ghost uppercase">
              INCIDENT RESPONSE SWARM · MULTI-AGENT AI SYSTEM
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
