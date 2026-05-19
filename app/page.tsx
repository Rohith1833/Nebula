'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Cinematic loading sequence
    const t1 = setTimeout(() => setStage(1), 800);  // Black screen for 800ms
    const t2 = setTimeout(() => setStage(2), 1400); // Eyebrow in
    const t3 = setTimeout(() => setStage(3), 2200); // NEBULA in
    const t4 = setTimeout(() => setStage(4), 2800); // Line in
    const t5 = setTimeout(() => setStage(5), 3400); // Form in

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/intro');
  };

  return (
    <main className="min-h-screen bg-void flex flex-col items-center justify-center bg-film-grain overflow-hidden selection:bg-amber selection:text-void">
      <div className="flex flex-col items-center w-full max-w-sm relative z-10 px-6">
        
        {/* Eyebrow */}
        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <span className="font-condensed text-[11px] tracking-[0.3em] text-ghost uppercase">
                Incident Response Swarm
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* NEBULA Logo */}
        <AnimatePresence>
          {stage >= 2 && (
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl md:text-[56px] tracking-[0.12em] text-bone leading-none"
            >
              NEBULA
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Line */}
        <AnimatePresence>
          {stage >= 3 && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-[80px] h-[1px] bg-ghost my-6 origin-center"
            />
          )}
        </AnimatePresence>

        {/* Form Elements */}
        <AnimatePresence>
          {stage >= 4 && (
            <form onSubmit={handleLogin} className="w-full flex flex-col items-center gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <input
                  type="email"
                  placeholder="USER IDENTIFICATION"
                  required
                  className="w-full bg-transparent border-b border-smoke focus:border-amber pb-3 text-sm font-body text-bone placeholder:text-ghost focus:outline-none transition-colors duration-500 rounded-none uppercase tracking-wider"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <input
                  type="password"
                  placeholder="AUTHENTICATION KEY"
                  required
                  className="w-full bg-transparent border-b border-smoke focus:border-amber pb-3 text-sm font-body text-bone placeholder:text-ghost focus:outline-none transition-colors duration-500 rounded-none uppercase tracking-wider"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4"
              >
                <button
                  type="submit"
                  className="font-display text-[18px] tracking-[0.12em] bg-transparent border border-ghost text-bone px-12 py-3.5 hover:border-amber hover:text-amber transition-colors duration-400"
                >
                  ACCESS SYSTEM
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6"
              >
                <button
                  type="button"
                  onClick={() => router.push('/intro')}
                  className="font-condensed text-[11px] tracking-[0.2em] text-ghost hover:underline hover:text-bone transition-colors duration-300 uppercase"
                >
                  CONTINUE AS GUEST →
                </button>
              </motion.div>
            </form>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
