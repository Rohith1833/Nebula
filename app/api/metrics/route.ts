import { NextResponse } from 'next/server';

export async function GET() {
  const metrics = {
    cpuUsage: 14.5,
    memoryUsage: 38.2, // in GB
    totalMemory: 64.0,
    queriesProcessed: 1248,
    avgResponseTime: 340, // in ms
    successRate: 98.4,
    historicalCpu: [
      { time: '10:00', cpu: 12 },
      { time: '10:05', cpu: 18 },
      { time: '10:10', cpu: 15 },
      { time: '10:15', cpu: 32 },
      { time: '10:20', cpu: 22 },
      { time: '10:25', cpu: 14 },
    ],
    agentLoads: [
      { name: 'Planner', load: 8 },
      { name: 'Memory', load: 4 },
      { name: 'Search', load: 24 },
      { name: 'Executor', load: 12 },
      { name: 'Validator', load: 6 },
      { name: 'Voice', load: 2 },
    ]
  };

  return NextResponse.json(metrics);
}
