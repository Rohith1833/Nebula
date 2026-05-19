import { create } from 'zustand';

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface Incident {
  id: string;
  type: string;
  severity: Severity;
  detectedAt: string;
  elapsed: string;
  slaLimit: number;
  playbook?: { id: string; action: string; checked: boolean }[];
  confidence?: number;
}

export interface LogEntry {
  id: string;
  agentId: string;
  agentName: string;
  message: string;
  timestamp: string;
  isComplete?: boolean;
}

interface IncidentState {
  currentIncident: Incident | null;
  incidents: Incident[];
  activityLog: LogEntry[];
  isSimulating: boolean;
  isResolved: boolean;
  
  setCurrentIncident: (incident: Incident | null) => void;
  addLogEntry: (entry: LogEntry) => void;
  setSimulating: (bool: boolean) => void;
  resolveIncident: () => void;
  resetIncident: () => void;
  togglePlaybookAction: (actionId: string) => void;
}

export const useIncidentStore = create<IncidentState>((set) => ({
  currentIncident: null,
  incidents: [],
  activityLog: [],
  isSimulating: false,
  isResolved: false,

  setCurrentIncident: (incident) => set({ currentIncident: incident }),
  addLogEntry: (entry) => set((state) => ({ activityLog: [...state.activityLog, entry] })),
  setSimulating: (bool) => set({ isSimulating: bool }),
  resolveIncident: () => set({ isResolved: true, isSimulating: false }),
  resetIncident: () => set({ 
    currentIncident: null, 
    activityLog: [], 
    isSimulating: false, 
    isResolved: false 
  }),
  togglePlaybookAction: (actionId) => set((state) => {
    if (!state.currentIncident || !state.currentIncident.playbook) return state;
    const updatedPlaybook = state.currentIncident.playbook.map(action => 
      action.id === actionId ? { ...action, checked: !action.checked } : action
    );
    return { currentIncident: { ...state.currentIncident, playbook: updatedPlaybook } };
  }),
}));
