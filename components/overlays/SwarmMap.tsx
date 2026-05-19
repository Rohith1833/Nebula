'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactFlow, { Background, MiniMap, Controls, Node, Edge, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { useUIStore } from '@/store/uiStore';
import { useAgentStore } from '@/store/agentStore';
import { X, Network } from 'lucide-react';

const CustomAgentNode = ({ data }: { data: { name: string; status: string; color: string; role: string } }) => {
  return (
    <div 
      className="bg-carbon border px-4 py-3 min-w-[180px] shadow-lg text-left"
      style={{ borderColor: data.status === 'active' ? data.color : '#1E1E24', borderLeft: `4px solid ${data.color}` }}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-display text-sm tracking-wider text-bone uppercase">{data.name}</span>
        <span className="font-condensed text-[9px] text-ghost uppercase tracking-wide">{data.role}</span>
        <span className="font-condensed text-[8px] mt-2 block" style={{ color: data.status === 'active' ? data.color : '#4A4A52' }}>
          {data.status === 'active' ? '● RUNNING INFERENCE' : data.status === 'done' ? '✓ TASK COMPLETE' : '○ IDLE'}
        </span>
      </div>
    </div>
  );
};

export const SwarmMap: React.FC = () => {
  const { isSwarmMapOpen, toggleSwarmMap } = useUIStore();
  const { agents } = useAgentStore();

  const nodeTypes = useMemo(() => ({ agentNode: CustomAgentNode }), []);

  const { nodes, edges } = useMemo(() => {
    const nodesList: Node[] = agents.map((agent, index) => ({
      id: agent.id,
      type: 'agentNode',
      position: { x: 250, y: index * 120 + 50 },
      data: {
        name: agent.name,
        role: agent.role,
        color: agent.color,
        status: agent.status
      },
    }));

    const edgesList: Edge[] = [];
    for (let i = 0; i < agents.length - 1; i++) {
      const source = agents[i];
      const target = agents[i + 1];
      const isFlowing = source.status === 'done' || source.status === 'active';
      
      edgesList.push({
        id: `e-${source.id}-${target.id}`,
        source: source.id,
        target: target.id,
        animated: isFlowing,
        label: isFlowing ? 'STREAMING TELEMETRY' : 'IDLE LINK',
        labelStyle: { fill: '#4A4A52', fontSize: 8, fontFamily: 'Barlow Condensed', fontWeight: 500 },
        labelBgPadding: [4, 2],
        labelBgBorderRadius: 2,
        labelBgStyle: { fill: '#050507', color: '#fff', fillOpacity: 0.8 },
        style: { 
          stroke: isFlowing ? source.color : '#1E1E24',
          strokeWidth: isFlowing ? 2 : 1,
        },
      });
    }

    return { nodes: nodesList, edges: edgesList };
  }, [agents]);

  return (
    <AnimatePresence>
      {isSwarmMapOpen && (
        <div className="fixed inset-0 z-[120] bg-void flex flex-col font-body select-none">
          {/* Header */}
          <div className="h-[48px] bg-obsidian border-b border-smoke px-6 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <Network size={16} className="text-amber" />
              <span className="font-display text-base tracking-widest text-bone mt-0.5">
                SWARM TOPOLOGY
              </span>
            </div>
            <button 
              onClick={toggleSwarmMap}
              className="text-ghost hover:text-bone transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Canvas */}
          <div className="flex-1 bg-void relative">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              fitView
              attributionPosition="bottom-left"
            >
              <Background color="#1E1E24" gap={16} size={1} />
              <Controls className="bg-carbon border border-smoke text-bone fill-bone" />
              <MiniMap 
                nodeColor={(node) => (node.data as any).color || '#A8A9B0'}
                maskColor="rgba(5, 5, 7, 0.7)"
                className="bg-obsidian border border-smoke"
              />
            </ReactFlow>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default SwarmMap;
