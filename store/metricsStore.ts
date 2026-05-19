import { create } from 'zustand';

interface MetricsState {
  cpu: number;
  memory: number;
  network: number;
  totalResolved: number;
  activeCount: number;
  avgResponseTime: string;
  updateMetrics: (metrics: Partial<MetricsState>) => void;
}

export const useMetricsStore = create<MetricsState>((set) => ({
  cpu: 12,
  memory: 45,
  network: 8,
  totalResolved: 1284,
  activeCount: 0,
  avgResponseTime: '14.2s',
  updateMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),
}));
