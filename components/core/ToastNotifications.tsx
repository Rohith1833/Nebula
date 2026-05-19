'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/uiStore';
import { X } from 'lucide-react';

const BorderColors = {
  CRITICAL: 'border-l-[2px] border-l-crimson border-smoke',
  HIGH: 'border-l-[2px] border-l-amber border-smoke',
  RESOLVED: 'border-l-[2px] border-l-gold border-smoke',
  INFO: 'border-l-[2px] border-l-iron border-smoke',
  info: 'border-l-[2px] border-l-iron border-smoke',
  success: 'border-l-[2px] border-l-gold border-smoke',
  warning: 'border-l-[2px] border-l-amber border-smoke',
  error: 'border-l-[2px] border-l-crimson border-smoke',
};

const BadgeColors = {
  CRITICAL: 'text-crimson bg-crimson/10 border-crimson/20',
  HIGH: 'text-ember bg-ember/10 border-ember/20',
  RESOLVED: 'text-gold bg-gold/10 border-gold/20',
  INFO: 'text-ghost bg-ghost/10 border-smoke',
  info: 'text-ghost bg-ghost/10 border-smoke',
  success: 'text-gold bg-gold/10 border-gold/20',
  warning: 'text-ember bg-ember/10 border-ember/20',
  error: 'text-crimson bg-crimson/10 border-crimson/20',
};

export const ToastNotifications: React.FC = () => {
  const { notifications, removeNotification } = useUIStore();

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 w-[360px] pointer-events-none select-none">
      <AnimatePresence>
        {notifications.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeNotification} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem = ({ toast, onRemove }: { toast: any, onRemove: (id: string) => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 5000); // 5s auto-dismiss
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-auto bg-obsidian border p-3 flex gap-3 items-start shadow-lg ${
        BorderColors[toast.type as keyof typeof BorderColors] || BorderColors.INFO
      }`}
    >
      <div className="flex-1 flex flex-col gap-1.5 min-w-0">
        <div className="flex items-center justify-between">
          <span className={`font-condensed text-[9px] tracking-wider px-1.5 py-0.5 border uppercase font-semibold ${
            BadgeColors[toast.type as keyof typeof BadgeColors] || BadgeColors.INFO
          }`}>
            {toast.type}
          </span>
          <span className="font-data text-[9px] text-ghost">
            {toast.timestamp}
          </span>
        </div>
        <p className="font-editorial text-[13px] text-bone leading-normal">
          {toast.message}
        </p>
      </div>

      <button
        onClick={() => onRemove(toast.id)}
        className="text-ghost hover:text-bone p-0.5 transition-colors"
      >
        <X size={12} />
      </button>
    </motion.div>
  );
};

export default ToastNotifications;
