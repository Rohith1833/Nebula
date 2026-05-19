'use client';

import React from 'react';
import LeftPanel from '@/components/dashboard/LeftPanel';
import CenterPanel from '@/components/dashboard/CenterPanel';
import RightPanel from '@/components/dashboard/RightPanel';
import AgentDrawer from '@/components/overlays/AgentDrawer';
import CommandPalette from '@/components/overlays/CommandPalette';
import SwarmMap from '@/components/overlays/SwarmMap';
import SettingsDrawer from '@/components/overlays/SettingsDrawer';
import ToastNotifications from '@/components/core/ToastNotifications';
import { useSimulation } from '@/hooks/useSimulation';

export default function DashboardPage() {
  // Mount the simulation hook at the page level so it runs globally
  useSimulation();

  return (
    <div className="w-full h-[calc(100vh-48px)] flex relative overflow-hidden">
      <ToastNotifications />
      <CommandPalette />
      <SwarmMap />
      <SettingsDrawer />
      {/* LEFT */}

      <div className="flex-none hidden lg:block">
        <LeftPanel />
      </div>

      {/* CENTER */}
      <div className="flex-1 min-w-0">
        <CenterPanel />
      </div>

      {/* RIGHT */}
      <div className="flex-none hidden lg:block">
        <RightPanel />
      </div>

      {/* DRAWER */}
      <AgentDrawer />
    </div>
  );
}
