import { NextResponse } from 'next/server';

export async function GET() {
  const agents = [
    {
      id: 'planner',
      name: 'Planner Agent',
      role: '🧠 Orchestration & Routing',
      status: 'idle',
      description: 'Deconstructs complex queries into subtasks, delegates jobs to specialists, and synthesizes final solutions.',
      responseTime: 320,
      successRate: 99.4,
    },
    {
      id: 'memory',
      name: 'Memory Agent',
      role: '💾 Vector Store & Context',
      status: 'idle',
      description: 'Retrieves long-term user context, episodic knowledge, and semantic vectors from past conversations.',
      responseTime: 180,
      successRate: 98.8,
    },
    {
      id: 'search',
      name: 'Search/Retrieval Agent',
      role: '🔍 Live Web & APIs Retrieval',
      status: 'idle',
      description: 'Queries live web indexes, extracts raw documents, parses semantic snippets, and checks real-time APIs.',
      responseTime: 680,
      successRate: 96.5,
    },
    {
      id: 'executor',
      name: 'Executor Agent',
      role: '⚡ Code Running & Tool Execution',
      status: 'idle',
      description: 'Executes scripts, runs sandbox command routines, computes data formulas, and carries out operations.',
      responseTime: 450,
      successRate: 95.2,
    },
    {
      id: 'validator',
      name: 'Validator Agent',
      role: '✅ Fact-Checking & Guardrails',
      status: 'idle',
      description: 'Applies rigid compliance schemas, scans for hallucination vulnerabilities, and verifies logical outputs.',
      responseTime: 290,
      successRate: 99.9,
    },
    {
      id: 'voice',
      name: 'Voice/Interaction Agent',
      role: '🎤 Speech Synthesis & UI Vocalizer',
      status: 'idle',
      description: 'Transforms raw output text to phonetic patterns, generates high-fidelity voice output, and manages HUD elements.',
      responseTime: 120,
      successRate: 99.2,
    },
  ];

  return NextResponse.json(agents);
}
