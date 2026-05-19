import { create } from 'zustand';

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  agentId: string;
  agentName: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'code' | 'search';
  payload?: any; // Extra data like search results or code snippets
}

export interface QueryHistoryItem {
  id: string;
  query: string;
  timestamp: string;
  status: 'completed' | 'failed';
  result: string;
  agentsInvolved: string[]; // List of agent IDs
  activityCount: number;
}

interface QueryState {
  currentQuery: string;
  isProcessing: boolean;
  queryHistory: QueryHistoryItem[];
  activityLogs: ActivityLogItem[];
  setCurrentQuery: (query: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  addToHistory: (item: QueryHistoryItem) => void;
  addActivityLog: (log: Omit<ActivityLogItem, 'id' | 'timestamp'>) => void;
  clearActivityLogs: () => void;
  resetQueryState: () => void;
}

export const useQueryStore = create<QueryState>((set) => ({
  currentQuery: '',
  isProcessing: false,
  queryHistory: [
    {
      id: 'h1',
      query: 'Check system vulnerability logs for database servers and review port rules.',
      timestamp: '10 mins ago',
      status: 'completed',
      result: 'No high-risk vulnerabilities found. Database port 5432 is restricted to internal VPC network blocks. 3 minor port configurations warning flags resolved.',
      agentsInvolved: ['planner', 'memory', 'search', 'executor', 'validator'],
      activityCount: 14,
    },
    {
      id: 'h2',
      query: 'Synthesize standard financial report for Q1 operational costs.',
      timestamp: '1 hour ago',
      status: 'completed',
      result: 'Q1 Operating expense total: $148,290. Major spikes occurred in cloud server allocations ($34k). Validator agent cleared accuracy margins under 0.05% deviations.',
      agentsInvolved: ['planner', 'memory', 'executor', 'validator', 'voice'],
      activityCount: 9,
    }
  ],
  activityLogs: [],
  setCurrentQuery: (currentQuery) => set({ currentQuery }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  addToHistory: (item) => set((state) => ({ queryHistory: [item, ...state.queryHistory] })),
  addActivityLog: (log) =>
    set((state) => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + `.${String(now.getMilliseconds()).padStart(3, '0')}`;
      const newLog: ActivityLogItem = {
        ...log,
        id: `log-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: timeStr,
      };
      return { activityLogs: [...state.activityLogs, newLog] };
    }),
  clearActivityLogs: () => set({ activityLogs: [] }),
  resetQueryState: () => set({ currentQuery: '', isProcessing: false, activityLogs: [] }),
}));
