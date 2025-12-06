import React, { useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
  MarkerType,
  Connection,
  Edge,
} from '@xyflow/react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, RefreshCw, Scale, Brain, Heart, Leaf, ShoppingBag, UserCheck } from 'lucide-react';

// Custom Node Components
const ProcessNode = ({ data }: { data: { label: string; description: string; icon?: React.ElementType } }) => {
  const Icon = data.icon;
  return (
    <div className="px-4 py-3 shadow-sm bg-card border-2 border-primary min-w-[250px] relative group hover:shadow-md transition-shadow">
      <Handle type="target" position={Position.Top} className="!bg-primary !w-3 !h-3" />
      <div className="flex items-start gap-3">
        {Icon && <div className="mt-1 p-1.5 bg-secondary rounded-sm"><Icon className="w-4 h-4" /></div>}
        <div>
          <div className="font-bold text-sm uppercase tracking-wide mb-1 font-mono">{data.label}</div>
          <div className="text-xs text-muted-foreground leading-relaxed font-sans">{data.description}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-3 !h-3" />
    </div>
  );
};

const ShockNode = ({ data }: { data: { label: string; description: string; cost: string } }) => {
  return (
    <div className="px-5 py-4 shadow-lg bg-destructive text-destructive-foreground border-4 border-destructive min-w-[280px] relative">
      <Handle type="target" position={Position.Top} className="!bg-white !w-3 !h-3" />
      <div className="flex items-center gap-2 mb-2">
        <AlertTriangle className="w-5 h-5 fill-current" />
        <span className="font-black text-sm uppercase tracking-widest font-mono">COGNITIVE DISSONANCE</span>
      </div>
      <div className="text-2xl font-bold mb-2 font-mono">{data.cost}</div>
      <div className="text-xs opacity-90 font-sans">{data.description}</div>
      
      {/* Logic Annotation attached visually */}
      <div className="absolute -right-[220px] top-0 w-[200px] bg-card text-card-foreground border border-border p-3 text-[10px] shadow-sm hidden md:block">
        <div className="font-mono font-bold mb-1 border-b border-border pb-1 flex items-center gap-1">
          <Scale className="w-3 h-3" /> 
          LOGIC: COST CALCULATION
        </div>
        <p className="leading-tight text-muted-foreground">
          Consumption inputs are weighted against resource equity metrics (e.g., water, land use, animal suffering units) to generate the final ethical cost score.
        </p>
        <div className="absolute left-0 top-4 -translate-x-1/2 w-2 h-2 bg-card border-l border-b border-border rotate-45"></div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="!bg-white !w-3 !h-3" />
    </div>
  );
};

const DecisionNode = ({ data }: { data: { label: string; optionA: string; optionB: string } }) => {
  return (
    <div className="px-6 py-4 shadow-md bg-card border-2 border-primary min-w-[300px] relative">
      <Handle type="target" position={Position.Top} className="!bg-primary !w-3 !h-3" />
      <div className="text-center mb-4">
        <div className="font-bold text-sm uppercase font-mono">{data.label}</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="text-xs border border-primary/20 p-2 bg-secondary text-center rounded-sm">
            <span className="block font-bold mb-1">Option A</span>
            {data.optionA}
        </div>
        <div className="text-xs border border-primary/20 p-2 bg-secondary text-center rounded-sm">
            <span className="block font-bold mb-1">Option B</span>
            {data.optionB}
        </div>
      </div>
      {/* Two source handles for branching */}
      <Handle type="source" position={Position.Bottom} id="a" style={{ left: '25%' }} className="!bg-primary !w-3 !h-3" />
      <Handle type="source" position={Position.Bottom} id="b" style={{ left: '75%' }} className="!bg-primary !w-3 !h-3" />
    </div>
  );
};

const IdentityNode = ({ data }: { data: { label: string; roles: string[] } }) => {
  return (
    <div className="px-4 py-3 shadow-sm bg-card border-2 border-primary min-w-[250px] relative">
      <Handle type="target" position={Position.Top} className="!bg-primary !w-3 !h-3" />
      <div className="font-bold text-sm uppercase tracking-wide mb-2 font-mono text-center">{data.label}</div>
      <div className="space-y-1">
        {data.roles.map((role, i) => (
          <div key={i} className="flex items-center gap-2 text-xs p-1.5 bg-secondary/50 border border-transparent hover:border-primary/20 transition-colors cursor-pointer">
            <div className="w-3 h-3 border border-primary rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 hover:opacity-100"></div>
            </div>
            {role}
          </div>
        ))}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-3 !h-3" />
    </div>
  );
};

const EndNode = ({ data }: { data: { label: string } }) => {
  return (
    <div className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-mono text-sm font-bold shadow-md border-2 border-primary relative">
      <Handle type="target" position={Position.Top} className="!bg-transparent !w-3 !h-3 border-none" />
      {data.label}
      <Handle type="source" position={Position.Right} className="!bg-primary-foreground !w-2 !h-2" />
    </div>
  );
};

const StartNode = ({ data }: { data: { label: string } }) => {
    return (
      <div className="px-6 py-3 rounded-full bg-card text-foreground font-mono text-sm font-bold shadow-md border-2 border-primary relative">
        {data.label}
        <Handle type="source" position={Position.Bottom} className="!bg-primary !w-3 !h-3" />
      </div>
    );
  };

const nodeTypes = {
  process: ProcessNode,
  shock: ShockNode,
  decision: DecisionNode,
  identity: IdentityNode,
  end: EndNode,
  start: StartNode
};

// Initial Graph Data
const initialNodes = [
  {
    id: 'start',
    type: 'start',
    position: { x: 400, y: 0 },
    data: { label: 'START' },
  },
  {
    id: '1',
    type: 'process',
    position: { x: 350, y: 150 },
    data: { 
      label: '1. Qualitative Bias Confrontation (QBC)', 
      description: 'User answers qualitative questions to establish Ego Investment. "Is consumption mainly about convenience or ethics?"',
      icon: Brain
    },
  },
  {
    id: '2',
    type: 'process',
    position: { x: 350, y: 350 },
    data: { 
      label: '2. Data Input', 
      description: 'User enters weekly consumption points (meat meals, packaged snacks).',
      icon: ShoppingBag
    },
  },
  {
    id: '3',
    type: 'shock',
    position: { x: 335, y: 550 }, // Slightly offset to center larger node
    data: { 
      label: '3. The Shock Screen', 
      cost: 'COST: 4.5 ENTITIES',
      description: 'Graphic display of objective consumption cost. Triggers Cognitive Dissonance.'
    },
  },
  {
    id: '4',
    type: 'process',
    position: { x: 350, y: 750 },
    data: { 
      label: '4. Ethical Translation', 
      description: 'Links high score to systemic entitlement and inequity. Guides user to introspection.',
      icon: Scale
    },
  },
  {
    id: '5',
    type: 'decision',
    position: { x: 325, y: 900 },
    data: { 
      label: '5. Ethical Resolutions', 
      optionA: 'Commit to Plant-Forward Diet',
      optionB: 'Embrace Minimalist Consumption'
    },
  },
  // Branch A
  {
    id: '6a',
    type: 'process',
    position: { x: 150, y: 1100 },
    data: { 
      label: '6A. Satvic/Vegan Resources', 
      description: 'Recipes and nutrition guides for plant-based transition.',
      icon: Leaf
    },
  },
  // Branch B
  {
    id: '6b',
    type: 'process',
    position: { x: 550, y: 1100 },
    data: { 
      label: '6B. Durability Guides', 
      description: 'Guides on ethical consumption, repair, and longevity.',
      icon: RefreshCw
    },
  },
  {
    id: '7',
    type: 'identity',
    position: { x: 350, y: 1300 },
    data: { 
      label: '7. Identity Affirmation', 
      roles: ['I am an Ethical Steward', 'I am a Catalyst for Equity']
    },
  },
  {
    id: '8',
    type: 'process',
    position: { x: 350, y: 1500 },
    data: { 
      label: '8. Long-Term Behavior', 
      description: 'Tips for sustained practice: "Humility over Perfection".',
      icon: Heart
    },
  },
  {
    id: '9',
    type: 'process',
    position: { x: 350, y: 1700 },
    data: { 
      label: '9. New Ethical Identity', 
      description: 'Display successful shift in moral self-image.',
      icon: UserCheck
    },
  },
  {
    id: 'end',
    type: 'end',
    position: { x: 400, y: 1900 },
    data: { label: 'RESOLUTION ACHIEVED' },
  },
  // Re-assessment Loop Node
  {
    id: 'reassess',
    type: 'process',
    position: { x: 750, y: 800 },
    data: {
        label: 'Re-assessment Prompt',
        description: 'Triggered after 30 days. Initiates abbreviated VVM flow.',
        icon: RefreshCw
    }
  }
];

const initialEdges = [
  { id: 'e-start-1', source: 'start', target: '1', type: 'smoothstep' },
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep' },
  { id: 'e2-3', source: '2', target: '3', type: 'smoothstep', animated: true, style: { stroke: 'hsl(var(--destructive))' } },
  { id: 'e3-4', source: '3', target: '4', type: 'smoothstep' },
  { id: 'e4-5', source: '4', target: '5', type: 'smoothstep' },
  
  // Branching
  { id: 'e5-6a', source: '5', sourceHandle: 'a', target: '6a', type: 'smoothstep', label: 'Diet Path' },
  { id: 'e5-6b', source: '5', sourceHandle: 'b', target: '6b', type: 'smoothstep', label: 'Consumption Path' },
  
  // Re-merging
  { id: 'e6a-7', source: '6a', target: '7', type: 'smoothstep' },
  { id: 'e6b-7', source: '6b', target: '7', type: 'smoothstep' },
  
  { id: 'e7-8', source: '7', target: '8', type: 'smoothstep' },
  { id: 'e8-9', source: '8', target: '9', type: 'smoothstep' },
  { id: 'e9-end', source: '9', target: 'end', type: 'smoothstep' },

  // Feedback Loop
  { 
      id: 'e-end-reassess', 
      source: 'end', 
      target: 'reassess', 
      type: 'smoothstep', 
      animated: true, 
      style: { strokeDasharray: '5 5' },
      label: '30 Days Later'
  },
  { 
      id: 'e-reassess-2', 
      source: 'reassess', 
      target: '2', 
      type: 'smoothstep',
      style: { strokeDasharray: '5 5' },
      label: 'Abbreviated Flow'
  }
];

export default function Flowchart() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  return (
    <div className="w-full h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card p-4 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
                <h1 className="text-xl font-bold font-mono tracking-tighter">VIRTUE VENDING MACHINE</h1>
                <p className="text-xs text-muted-foreground font-mono">Where the stories we cling to soften into the clarity we need</p>
            </div>
            <div className="flex gap-2">
                <div className="text-[10px] border border-border px-2 py-1 font-mono uppercase">Academic Mode</div>
                <div className="text-[10px] bg-primary text-primary-foreground px-2 py-1 font-mono uppercase">Flow Visualization</div>
            </div>
        </div>
      </header>
      
      <div className="flex-1 w-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-right"
          className="bg-background"
          minZoom={0.5}
          defaultEdgeOptions={{ type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed } }}
        >
          <Background color="#e5e5e5" gap={20} size={1} />
          <Controls className="!bg-card !border-border !shadow-none" />
          <MiniMap 
            className="!bg-card !border-border" 
            nodeColor={(n) => {
                if (n.type === 'shock') return 'hsl(var(--destructive))';
                if (n.type === 'end') return 'hsl(var(--primary))';
                return 'hsl(var(--secondary))';
            }}
          />
        </ReactFlow>

        {/* Legend / Key Overlay */}
        <div className="absolute bottom-8 left-8 bg-card/90 border border-border p-4 backdrop-blur-sm max-w-xs shadow-sm hidden md:block">
            <h3 className="font-bold font-mono text-xs mb-3 border-b border-border pb-2">FLOW KEY</h3>
            <div className="space-y-2 text-xs font-sans">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-primary"></div>
                    <span>Process Step</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive border border-destructive"></div>
                    <span>Cognitive Dissonance (Shock)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-primary rotate-45"></div>
                    <span>Decision / Branching</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-0.5 border-t border-dashed border-primary"></div>
                    <span>Feedback Loop (Time Delayed)</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
