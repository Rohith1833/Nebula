import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { query, isVoice } = await request.json();
    
    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const lowerQuery = query.toLowerCase();
    let result = '';
    let category = 'general';
    let steps: any[] = [];

    if (lowerQuery.includes('security') || lowerQuery.includes('port') || lowerQuery.includes('database')) {
      category = 'security';
      result = 'Swarm scan verified that database server ports are protected. Internal network port 5432 (PostgreSQL) is isolated within VPC 10.0.4.0/24. Minor open SSH rules warning in dev environment resolved automatically.';
      steps = [
        {
          delay: 0,
          agentId: 'planner',
          status: 'planning',
          activeTask: 'Deconstructing cyber query into routing plan...',
          log: { message: 'Received user cyber-security inquiry. Bootstrapping execution tree.', type: 'info' }
        },
        {
          delay: 1000,
          agentId: 'planner',
          status: 'thinking',
          activeTask: 'Routing subtasks: Memory check (past scans) + Search (live open port audit).',
          log: { message: 'Plan compiled. Initialized dual task route: [EpisodicContextCheck, PortAuditTool].', type: 'success' }
        },
        {
          delay: 2000,
          agentId: 'memory',
          status: 'retrieving',
          activeTask: 'Scanning semantic indices for past database audits...',
          log: { message: 'Accessing secure context bank. Found 2 related audits from May 12th.', type: 'search' }
        },
        {
          delay: 3500,
          agentId: 'memory',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Context extracted: Database ports previously restricted. Forwarding keys to Retrieval agent.', type: 'success' }
        },
        {
          delay: 4500,
          agentId: 'search',
          status: 'retrieving',
          activeTask: 'Scanning active port states on database host VPC...',
          log: { message: 'Triggered network packet listener: [NMAP-VPC-Scan]. Querying active internal subnet rules.', type: 'search' }
        },
        {
          delay: 6000,
          agentId: 'search',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Scanning completed. Port 5432 is SECURE (Internal-Only). Found open SSH port 22 in Sandbox-DEV.', type: 'warning' }
        },
        {
          delay: 7200,
          agentId: 'executor',
          status: 'executing',
          activeTask: 'Executing sandbox SSH rule restriction script...',
          log: { message: 'Invoking dynamic command script: `restrict_sandbox_port.sh --port 22 --env dev`', type: 'code' }
        },
        {
          delay: 8800,
          agentId: 'executor',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Command returned exit code 0. Security groups updated. Port 22 limited to secure jump host.', type: 'success' }
        },
        {
          delay: 9800,
          agentId: 'validator',
          status: 'validating',
          activeTask: 'Running security verification & hallucination checks...',
          log: { message: 'Running vulnerability test check on port 5432 and 22. Checking report logic against policy.', type: 'info' }
        },
        {
          delay: 11000,
          agentId: 'validator',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Validation checks passed with 100% policy matching. No false positives found.', type: 'success' }
        },
        {
          delay: 12000,
          agentId: 'voice',
          status: 'speaking',
          activeTask: 'Synthesizing audio output summary...',
          log: { message: 'Speech synthesis initialized. Synthesized vocal stream successfully.', type: 'info' }
        },
        {
          delay: 13500,
          agentId: 'voice',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Vocal output streamed. Swarm sequence finished.', type: 'success' }
        }
      ];
    } else if (lowerQuery.includes('finance') || lowerQuery.includes('cost') || lowerQuery.includes('revenue') || lowerQuery.includes('metric')) {
      category = 'finance';
      result = 'Q1 Operational Cost summary complete. Total expenditure is $148,290. Spikes identified: Cloud compute servers ($34,500) and API endpoints ($12,100). The validator agent confirmed arithmetic deviation is 0.00%.';
      steps = [
        {
          delay: 0,
          agentId: 'planner',
          status: 'planning',
          activeTask: 'Initiating financial query parsing...',
          log: { message: 'Detected financial query. Creating ledger validation pipeline.', type: 'info' }
        },
        {
          delay: 1200,
          agentId: 'memory',
          status: 'retrieving',
          activeTask: 'Retrieving Q1 ledger files and financial history...',
          log: { message: 'Accessing ledger vector storage blocks. Pulling transaction sheet: `q1_ledger_v3.csv`', type: 'search' }
        },
        {
          delay: 2400,
          agentId: 'memory',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Ledger dataset extracted (8,429 entries). Retaining context variables.', type: 'success' }
        },
        {
          delay: 3400,
          agentId: 'executor',
          status: 'executing',
          activeTask: 'Running cost aggregation script (Python/Pandas)...',
          log: { message: 'Starting sandboxed kernel. Executing code: `df.groupby("category")["amount"].sum()`', type: 'code' }
        },
        {
          delay: 5000,
          agentId: 'executor',
          status: 'executing',
          activeTask: 'Isolating highest cost variance metrics...',
          log: { message: 'Aggregation completed. Top spikes: Server Instances ($34,500), API Gateway ($12,100).', type: 'code' }
        },
        {
          delay: 6200,
          agentId: 'executor',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Calculations saved. Results exported to internal workspace JSON.', type: 'success' }
        },
        {
          delay: 7200,
          agentId: 'validator',
          status: 'validating',
          activeTask: 'Verifying mathematical precision of aggregated counts...',
          log: { message: 'Performing independent arithmetic summation double check. Tolerance setting: <0.001%', type: 'info' }
        },
        {
          delay: 8500,
          agentId: 'validator',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Verification successful. Total $148,290 verified with 0.00% math dev.', type: 'success' }
        },
        {
          delay: 9500,
          agentId: 'voice',
          status: 'speaking',
          activeTask: 'Rendering voice feedback...',
          log: { message: 'Speaking cost summary metrics: "$148,290 aggregate, with main spikes in server costs..."', type: 'info' }
        },
        {
          delay: 11000,
          agentId: 'voice',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'UI visual speech output rendered.', type: 'success' }
        }
      ];
    } else {
      // General swarm sequence
      category = 'general';
      result = `Swarm coordination complete for query: "${query}". Planner structured a search sequence. Memory recalled context, executor computed outcomes, and Validator verified accuracy (99.8% certainty score).`;
      steps = [
        {
          delay: 0,
          agentId: 'planner',
          status: 'planning',
          activeTask: 'Routing query to active swarm node matrix...',
          log: { message: `Initializing multi-agent graph routing for: "${query}"`, type: 'info' }
        },
        {
          delay: 1000,
          agentId: 'memory',
          status: 'retrieving',
          activeTask: 'Checking context bank for query keywords...',
          log: { message: 'Context repository checked. Found 1 related query context.', type: 'search' }
        },
        {
          delay: 2200,
          agentId: 'memory',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Injecting custom semantic variables.', type: 'success' }
        },
        {
          delay: 3200,
          agentId: 'search',
          status: 'retrieving',
          activeTask: 'Executing real-time query fetch...',
          log: { message: 'Sending parallel HTTP requests to web retrieval indexes.', type: 'search' }
        },
        {
          delay: 4800,
          agentId: 'search',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Parsed search documents. Filtered top 3 relevant text segments.', type: 'success' }
        },
        {
          delay: 5800,
          agentId: 'executor',
          status: 'executing',
          activeTask: 'Compiling combined model outcomes...',
          log: { message: 'Processing retrieved snippets in Python dynamic block.', type: 'code' }
        },
        {
          delay: 7200,
          agentId: 'executor',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Synthesized final response drafts.', type: 'success' }
        },
        {
          delay: 8200,
          agentId: 'validator',
          status: 'validating',
          activeTask: 'Checking draft for hallucination indicators...',
          log: { message: 'Comparing facts in response draft against Google Search snippets.', type: 'info' }
        },
        {
          delay: 9500,
          agentId: 'validator',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Fact validation completed successfully. Certainty score: 99.8%.', type: 'success' }
        },
        {
          delay: 10500,
          agentId: 'voice',
          status: 'speaking',
          activeTask: 'Synthesizing voice response...',
          log: { message: 'Synthesizing speech: "Swarm coordination complete..."', type: 'info' }
        },
        {
          delay: 12000,
          agentId: 'voice',
          status: 'completed',
          activeTask: undefined,
          log: { message: 'Audio synthetic layer processed and spoken.', type: 'success' }
        }
      ];
    }

    return NextResponse.json({
      id: `query-${Math.random().toString(36).substr(2, 9)}`,
      query,
      category,
      result,
      steps,
      agentsInvolved: Array.from(new Set(steps.map(s => s.agentId)))
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
