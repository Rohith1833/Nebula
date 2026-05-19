import { useEffect, useRef } from 'react';
import { useIncidentStore } from '@/store/incidentStore';
import { useAgentStore } from '@/store/agentStore';
import { useMetricsStore } from '@/store/metricsStore';
import { sound } from '@/lib/sound';

export const useSimulation = () => {
  const { isSimulating, addLogEntry, resolveIncident, currentIncident } = useIncidentStore();
  const { updateAgentStatus, setAgentTask, resetAgents } = useAgentStore();
  const { updateMetrics } = useMetricsStore();

  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    if (!isSimulating) {
      // Clear any pending timeouts if simulation is aborted
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      resetAgents();
      updateMetrics({ cpu: 12, memory: 45, network: 8, activeCount: 0 });
      return;
    }

    // Start Incident Detected Sound
    sound.playIncidentDetected();

    // SIMULATION SEQUENCE (Total ~14.2s)
    const schedule = (delay: number, fn: () => void) => {
      const t = setTimeout(fn, delay);
      timeoutsRef.current.push(t);
    };

    const runAgentStep = (
      agentId: string,
      message: string,
      startDelay: number,
      duration: number,
      cpuSpike: number
    ) => {
      schedule(startDelay, () => {
        sound.playAgentActivate();
        updateAgentStatus(agentId, 'active');
        setAgentTask(agentId, message);
        updateMetrics({ cpu: cpuSpike, network: cpuSpike * 0.8, activeCount: 1 });
        
        addLogEntry({
          id: Math.random().toString(),
          agentId,
          agentName: agentId.toUpperCase(),
          message,
          timestamp: new Date().toLocaleTimeString(),
        });
      });

      schedule(startDelay + duration, () => {
        updateAgentStatus(agentId, 'done');
        setAgentTask(agentId, null);
        addLogEntry({
          id: Math.random().toString(),
          agentId,
          agentName: agentId.toUpperCase(),
          message: `Task Complete: ${message}`,
          timestamp: new Date().toLocaleTimeString(),
          isComplete: true,
        });
      });
    };

    const type = currentIncident?.type || 'Anomaly';

    // Step 1: Monitoring (0s - 2s)
    runAgentStep('monitoring', `Detected unusual traffic pattern matching ${type} signature across primary ingress nodes.`, 0, 2000, 35);
    
    // Step 2: Detection (2.2s - 4.5s)
    runAgentStep('detection', `Classifying event payload. High probability of malicious intent. Initiating deep packet inspection.`, 2200, 2300, 65);

    // Step 3: Root Cause (4.8s - 8s)
    runAgentStep('root_cause', `Correlating VPC flow logs with recent auth service deployments. Found vulnerable endpoint lacking rate limits.`, 4800, 3200, 94);

    // Step 4: Validator (8.2s - 10.5s)
    runAgentStep('validator', `Cross-referencing IOCs with threat intelligence database. Threat confirmed. Confidence Score: 94.7%. False positive: NO.`, 8200, 2300, 45);

    // Step 5: Response (10.7s - 13s)
    runAgentStep('response', `Generating mitigation playbook. 1) Block 394 source IPs. 2) Enable aggressive WAF rate limiting.`, 10700, 2300, 55);

    // Step 6: Orchestrator (13.2s - 14.2s)
    runAgentStep('orchestrator', `Executing response playbook and compiling post-mortem executive report. All systems stabilizing.`, 13200, 1000, 85);

    // Finalize Resolution (14.5s)
    schedule(14500, () => {
      sound.playResolved();
      resolveIncident();
      updateMetrics({ cpu: 15, memory: 48, network: 12, activeCount: 0, totalResolved: 1285 });
    });

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, [isSimulating]); // intentionally omits other deps to only run once per simulation toggle
};
