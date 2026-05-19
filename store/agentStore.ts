import { create } from 'zustand';

export type AgentStatus = 'idle' | 'active' | 'done';

export interface Agent {
  id: string;
  name: string;
  role: string;
  color: string;
  status: AgentStatus;
  currentTask: string | null;
  successRate?: number;
  responseTime?: number;
  iconName: string;
  glowColor?: string;
  description?: string;
  cpuLoad?: number;
  memoryUsage?: number;
}

interface AgentState {
  agents: Agent[];
  activeAgents: string[];
  updateAgentStatus: (id: string, status: AgentStatus) => void;
  setAgentTask: (id: string, task: string | null) => void;
  resetAgents: () => void;
  updateAgentMetrics: (id: string, metrics: any) => void;
}

const initialAgents: Agent[] = [
  { id: 'monitoring', name: 'Monitoring', role: 'Infrastructure Surveillance', color: '#5C7A6B', status: 'idle', currentTask: null, successRate: 98, responseTime: 120, iconName: 'Bot', glowColor: 'rgba(92, 122, 107, 0.4)', description: 'Infrastructure Surveillance agent.', cpuLoad: 0, memoryUsage: 0 },
  { id: 'detection', name: 'Detection', role: 'Threat Awareness', color: '#7A5C6B', status: 'idle', currentTask: null, successRate: 95, responseTime: 240, iconName: 'Bot', glowColor: 'rgba(122, 92, 107, 0.4)', description: 'Threat Awareness agent.', cpuLoad: 0, memoryUsage: 0 },
  { id: 'root_cause', name: 'Root Cause', role: 'Deep Investigation', color: '#7A4A3A', status: 'idle', currentTask: null, successRate: 92, responseTime: 840, iconName: 'Bot', glowColor: 'rgba(122, 74, 58, 0.4)', description: 'Deep Investigation agent.', cpuLoad: 0, memoryUsage: 0 },
  { id: 'validator', name: 'Validator', role: 'Confirmation', color: '#6B6B3A', status: 'idle', currentTask: null, successRate: 99, responseTime: 310, iconName: 'Bot', glowColor: 'rgba(107, 107, 58, 0.4)', description: 'Confirmation agent.', cpuLoad: 0, memoryUsage: 0 },
  { id: 'response', name: 'Response', role: 'Action & Playbooks', color: '#7A5C3A', status: 'idle', currentTask: null, successRate: 94, responseTime: 140, iconName: 'Bot', glowColor: 'rgba(122, 92, 58, 0.4)', description: 'Action & Playbooks agent.', cpuLoad: 0, memoryUsage: 0 },
  { id: 'orchestrator', name: 'Orchestrator', role: 'Command Coordination', color: '#4A4A6B', status: 'idle', currentTask: null, successRate: 97, responseTime: 450, iconName: 'Bot', glowColor: 'rgba(74, 74, 107, 0.4)', description: 'Command Coordination agent.', cpuLoad: 0, memoryUsage: 0 },
];

export const useAgentStore = create<AgentState>((set) => ({
  agents: [...initialAgents],
  activeAgents: [],

  updateAgentStatus: (id, status) =>
    set((state) => {
      const updatedAgents = state.agents.map((a) => (a.id === id ? { ...a, status } : a));
      const activeAgents = updatedAgents.filter((a) => a.status === 'active').map((a) => a.id);
      return { agents: updatedAgents, activeAgents };
    }),

  setAgentTask: (id, task) =>
    set((state) => ({
      agents: state.agents.map((a) => (a.id === id ? { ...a, currentTask: task } : a)),
    })),

  resetAgents: () =>
    set({
      agents: [...initialAgents],
      activeAgents: [],
    }),

  updateAgentMetrics: (id, metrics) => {}
}));
