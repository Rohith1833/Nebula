'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, ChevronLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface TimelineStep {
  step: number;
  agentName: string;
  time: string;
  finding: string;
  confidence?: string;
  logs: string;
}

const mockTimelineSteps: TimelineStep[] = [
  {
    step: 1,
    agentName: 'MONITORING',
    time: '14:23:05',
    finding: 'Detected a major traffic spike targeting /api/auth. Ingress packets exceeded baseline threshold by 420%.',
    logs: 'INGRESS_FLOW: src=ANY dst=10.0.4.15 ports=[80, 443] status=THRESHOLD_EXCEEDED size=1.2GB/s'
  },
  {
    step: 2,
    agentName: 'DETECTION',
    time: '14:23:07',
    finding: 'Classified traffic patterns as Distributed Denial of Service (DDoS). Source IPs showing high concentration of botnet characteristics.',
    logs: 'CLASSIFICATION_ENGINE: pattern=DDOS confidence=0.98 threat_level=CRITICAL signature=SYN_FLOOD'
  },
  {
    step: 3,
    agentName: 'ROOT CAUSE',
    time: '14:23:10',
    finding: 'Identified API authentication database middleware failure caused by thread exhaustion from unauthenticated requests.',
    logs: 'ROOT_CAUSE_ANALYSIS: service=api-auth dependency=postgres latency=14500ms status=THREAD_EXHAUSTED'
  },
  {
    step: 4,
    agentName: 'VALIDATOR',
    time: '14:23:12',
    finding: 'Cross-referenced threat indicators. Determined 0.0% probability of a false positive. Confirming active active threat.',
    confidence: '94.7%',
    logs: 'VALIDATOR_REPORT: validated=true confidence_score=0.947 anomaly_factor=12.4 false_positive=false'
  },
  {
    step: 5,
    agentName: 'RESPONSE',
    time: '14:23:15',
    finding: 'Constructed response playbook with 5 distinct defensive mitigation actions. Pushing WAF rule changes.',
    logs: 'PLAYBOOK_GEN: actions=5 priority=IMMEDIATE target=cloudflare_waf status=READY'
  },
  {
    step: 6,
    agentName: 'ORCHESTRATOR',
    time: '14:23:18',
    finding: 'Successfully coordinated all swarm nodes. Playbook executed. Threat neutralized. Incident status flagged resolved.',
    logs: 'ORCHESTRATION_ENGINE: status=RESOLVED duration=14.2s post_mortem=COMPILED'
  }
];

export default function DeepIncidentView() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [expandedLogIdx, setExpandedLogIdx] = useState<number | null>(null);
  const [playbookActions, setPlaybookActions] = useState([
    { id: 1, label: 'Block 394 source IPs via Cloudflare API', checked: true },
    { id: 2, label: 'Enable aggressive rate limiting (/api/auth) on NGINX', checked: true },
    { id: 3, label: 'Update WAF security ruleset configurations', checked: true },
    { id: 4, label: 'Enable automatic CDN edge failover routing', checked: false },
    { id: 5, label: 'Alert primary on-call SRE responder team', checked: true },
  ]);

  const handleTogglePlaybook = (id: number) => {
    setPlaybookActions(prev => prev.map(a => a.id === id ? { ...a, checked: !a.checked } : a));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-void text-bone font-body selection:bg-amber selection:text-void pb-12 bg-film-grain">
      
      {/* HEADER */}
      <div className="h-[54px] bg-obsidian border-b border-smoke px-6 flex items-center justify-between">
        <button 
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-2 text-ghost hover:text-bone transition-colors"
        >
          <ChevronLeft size={16} />
          <span className="font-condensed text-[11px] tracking-wider uppercase mt-0.5">Back to Console</span>
        </button>
        
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-crimson" />
          <span className="font-display text-[18px] tracking-[0.15em] text-bone mt-0.5">
            NEBULA INCIDENT CENTER
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 mt-8">
        
        {/* INCIDENT DETAILS BAR */}
        <div className="border border-smoke bg-carbon/50 p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="px-2 py-0.5 text-[10px] font-condensed tracking-wider border border-crimson text-crimson bg-crimson/10 font-bold">
              CRITICAL
            </span>
            <span className="font-data text-[12px] text-bone">{id}</span>
            <span className="font-display text-[20px] text-bone tracking-widest leading-none">DDoS ATTACK</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-condensed text-[11px] text-ghost">
              DETECTED: <span className="text-fog">14:23:05</span>
            </span>
            <span className="font-condensed text-[11px] text-ghost">
              SLA STATUS: <span className="text-gold font-semibold">14.2s / 30s — MET</span>
            </span>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: TIMELINE */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-condensed text-[10px] tracking-[0.25em] text-ghost uppercase block">
              DETAILED INCIDENT TIMELINE
            </span>

            <div className="border border-smoke bg-carbon/30 p-6 relative flex flex-col gap-8">
              {/* Connecting line */}
              <div className="absolute left-[36px] top-6 bottom-6 w-[1px] bg-smoke" />

              {mockTimelineSteps.map((step, idx) => {
                const isExpanded = expandedLogIdx === idx;
                return (
                  <div key={step.step} className="relative flex gap-6 z-10">
                    {/* Circle Step Number */}
                    <div className="w-[24px] h-[24px] rounded-full border border-smoke bg-obsidian flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-[12px] text-bone mt-0.5">{step.step}</span>
                    </div>

                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-condensed text-[11px] tracking-wider text-amber font-semibold">
                          {step.agentName}
                        </span>
                        <span className="font-data text-[10px] text-ghost">{step.time}</span>
                      </div>

                      <p className="font-editorial text-[14px] text-bone leading-relaxed mt-1">
                        {step.finding}
                      </p>

                      {step.confidence && (
                        <span className="text-[10px] text-gold font-condensed tracking-wider mt-1 block">
                          CONFIDENCE INFERENCE: <span className="font-bold">{step.confidence}</span>
                        </span>
                      )}

                      {/* Collapsible raw logs */}
                      <div className="mt-2">
                        <button
                          onClick={() => setExpandedLogIdx(isExpanded ? null : idx)}
                          className="font-data text-[9px] text-ghost hover:text-bone underline transition-colors"
                        >
                          {isExpanded ? '[-] Hide System Log' : '[+] View Telemetry Log'}
                        </button>
                        
                        {isExpanded && (
                          <div className="mt-2 bg-void border border-smoke p-3 overflow-x-auto">
                            <code className="font-data text-[10px] text-fog block whitespace-pre">
                              {step.logs}
                            </code>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: DETAILS PANEL */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Severity Dial */}
            <div className="border border-smoke bg-carbon/50 p-6 flex flex-col items-center">
              <span className="font-condensed text-[10px] tracking-[0.25em] text-ghost uppercase self-start mb-4">
                SEVERITY RATINGS
              </span>
              
              <div className="relative w-[180px] h-[100px] overflow-hidden flex items-end justify-center mb-2">
                <svg className="absolute inset-0 w-full h-full">
                  <path 
                    d="M 20 90 A 70 70 0 0 1 160 90" 
                    fill="none" 
                    stroke="#1E1E24" 
                    strokeWidth="10" 
                  />
                  <path 
                    d="M 20 90 A 70 70 0 0 1 160 90" 
                    fill="none" 
                    stroke="#8B1A1A" 
                    strokeWidth="10" 
                    strokeDasharray="220"
                    strokeDashoffset="30" // represents 8.7/10
                  />
                </svg>
                <div className="flex flex-col items-center z-10 pb-1">
                  <span className="font-display text-4xl text-bone leading-none">8.7</span>
                  <span className="font-condensed text-[9px] text-ghost uppercase tracking-widest mt-1">CRITICAL INDEX</span>
                </div>
              </div>
            </div>

            {/* Affected Services */}
            <div className="border border-smoke bg-carbon/50 p-6">
              <span className="font-condensed text-[10px] tracking-[0.25em] text-ghost uppercase block mb-4">
                AFFECTED INSTANCES
              </span>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center py-1.5 border-b border-smoke">
                  <span className="font-body text-xs text-bone">auth-service-pod-3</span>
                  <span className="font-condensed text-[9px] text-crimson px-1.5 py-0.5 border border-crimson/20 bg-crimson/5">Degraded</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-smoke">
                  <span className="font-body text-xs text-bone">ingress-nginx-edge-1</span>
                  <span className="font-condensed text-[9px] text-ember px-1.5 py-0.5 border border-ember/20 bg-ember/5">Rate-Limiting</span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="font-body text-xs text-bone">postgres-auth-replica</span>
                  <span className="font-condensed text-[9px] text-gold px-1.5 py-0.5 border border-gold/20 bg-gold/5">Nominal</span>
                </div>
              </div>
            </div>

            {/* Response Playbook */}
            <div className="border border-smoke bg-carbon/50 p-6">
              <span className="font-condensed text-[10px] tracking-[0.25em] text-ghost uppercase block mb-4">
                MITIGATION PLAYBOOK
              </span>
              <div className="flex flex-col gap-3">
                {playbookActions.map(action => (
                  <label key={action.id} className="flex items-start gap-3 cursor-pointer select-none">
                    <input 
                      type="checkbox"
                      checked={action.checked}
                      onChange={() => handleTogglePlaybook(action.id)}
                      className="mt-0.5 rounded-none border border-smoke bg-transparent text-amber focus:ring-0 focus:ring-offset-0"
                    />
                    <span className={`font-body text-xs leading-normal ${action.checked ? 'text-ghost line-through' : 'text-bone'}`}>
                      {action.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Post-Mortem & Export */}
            <div className="border border-smoke bg-carbon/50 p-6 flex flex-col gap-4">
              <span className="font-condensed text-[10px] tracking-[0.25em] text-ghost uppercase block">
                POST-MORTEM EXECUTIVE REPORT
              </span>
              <p className="font-editorial text-[14px] text-fog leading-relaxed">
                The NEBULA Swarm identified a severe distributed denial-of-service event. Validator Agent verified the threat indicators with a 94.7% confidence score, dismissing all false positive variables. Response scripts successfully neutralized threat vectors inside 14.2 seconds, restoring operational baseline.
              </p>
              
              <button 
                onClick={handlePrint}
                className="mt-2 w-full font-display text-[16px] tracking-[0.1em] border border-amber text-amber hover:bg-amber/10 py-2.5 transition-colors flex items-center justify-center gap-2"
              >
                <ArrowUpRight size={14} />
                EXPORT REPORT AS PDF
              </button>
            </div>

          </div>

        </div>
      </div>

    </main>
  );
}
