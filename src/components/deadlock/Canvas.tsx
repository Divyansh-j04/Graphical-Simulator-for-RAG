import { useRef } from 'react';
import { SimNode, Edge, Mode, DeadlockResult } from '@/types/deadlock';
import { ProcessNode } from './ProcessNode';
import { ResourceNode } from './ResourceNode';
import { EdgesSVG } from './EdgesSVG';

interface CanvasProps {
  nodes: SimNode[];
  edges: Edge[];
  mode: Mode;
  selectedNodeId: string | null;
  deadlockResult: DeadlockResult | null;
  onCanvasClick: (x: number, y: number) => void;
  onNodeClick: (nodeId: string) => void;
  onEdgeClick: (edgeId: string) => void;
  onNodeDrag: (nodeId: string, x: number, y: number) => void;
}

export function Canvas({
  nodes,
  edges,
  mode,
  selectedNodeId,
  deadlockResult,
  onCanvasClick,
  onNodeClick,
  onEdgeClick,
  onNodeDrag,
}: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target !== canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    onCanvasClick(x, y);
  };

  return (
    <div
      ref={canvasRef}
      onClick={handleCanvasClick}
      className="relative flex-1 bg-canvas-bg canvas-grid overflow-hidden"
    >
      <EdgesSVG
        nodes={nodes}
        edges={edges}
        deadlockResult={deadlockResult}
        onEdgeClick={onEdgeClick}
        deleteMode={mode === 'delete'}
      />
      
      {nodes.map(node => {
        const isSelected = node.id === selectedNodeId;
        const isDeadlocked = deadlockResult?.cycleNodes.includes(node.id) ?? false;
        const isDraggable = mode === 'select';
        
        const NodeComponent = node.type === 'process' ? ProcessNode : ResourceNode;
        
        return (
          <NodeComponent
            key={node.id}
            node={node}
            isSelected={isSelected}
            isDeadlocked={isDeadlocked}
            isDraggable={isDraggable}
            onClick={() => onNodeClick(node.id)}
            onDrag={(x, y) => onNodeDrag(node.id, x, y)}
          />
        );
      })}
      
      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-muted-foreground">
            <p className="text-lg font-medium">Start Building Your Graph</p>
            <p className="text-sm mt-1">Add processes and resources, then connect them</p>
          </div>
        </div>
      )}
    </div>
  );
}
