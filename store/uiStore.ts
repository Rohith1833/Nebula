import { create } from 'zustand';

export type NotificationType = 'CRITICAL' | 'HIGH' | 'RESOLVED' | 'INFO' | 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  timestamp: string;
}

interface UIState {
  isCommandPaletteOpen: boolean;
  isAgentDrawerOpen: boolean;
  selectedAgentId: string | null;
  isSwarmMapOpen: boolean;
  isSettingsOpen: boolean;
  isSoundEnabled: boolean;
  soundVolume: number;
  selectedScenario: number;
  notifications: Notification[];
  activeModalId?: string | null;
  closeModal?: () => void;
  
  toggleCommandPalette: () => void;
  openAgentDrawer: (id: string) => void;
  closeAgentDrawer: () => void;
  toggleSwarmMap: () => void;
  toggleSettings: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (volume: number) => void;
  setSelectedScenario: (scenario: number) => void;
  pushNotification: (message: string, type: NotificationType) => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCommandPaletteOpen: false,
  isAgentDrawerOpen: false,
  selectedAgentId: null,
  isSwarmMapOpen: false,
  isSettingsOpen: false,
  isSoundEnabled: true,
  soundVolume: 0.3,
  selectedScenario: 0,
  notifications: [],
  activeModalId: null,
  closeModal: () => set({ activeModalId: null }),

  toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
  openAgentDrawer: (id) => set({ isAgentDrawerOpen: true, selectedAgentId: id }),
  closeAgentDrawer: () => set({ isAgentDrawerOpen: false, selectedAgentId: null }),
  toggleSwarmMap: () => set((state) => ({ isSwarmMapOpen: !state.isSwarmMapOpen })),
  toggleSettings: () => set((state) => ({ isSettingsOpen: !state.isSettingsOpen })),
  setSoundEnabled: (enabled) => set({ isSoundEnabled: enabled }),
  setSoundVolume: (volume) => set({ soundVolume: volume }),
  setSelectedScenario: (scenario) => set({ selectedScenario: scenario }),
  
  pushNotification: (message, type) => set((state) => {
    const newNotif: Notification = {
      id: Math.random().toString(),
      type,
      message,
      timestamp: new Date().toLocaleTimeString(),
    };
    // Keep stack limit of 3
    const updated = [newNotif, ...state.notifications].slice(0, 3);
    return { notifications: updated };
  }),
  
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
}));
