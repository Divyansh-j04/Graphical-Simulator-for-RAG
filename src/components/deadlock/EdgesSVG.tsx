import { SimNode, Edge, DeadlockResult } from '@/types/deadlock';

interface EdgesSVGProps {
  nodes: SimNode[];
  edges: Edge[];
  deadlockResult: DeadlockResult | null;
  onEdgeClick: (edgeId: string) => void;
  deleteMode: boolean;
}

function getCurvePath(x1: number, y1: number, x2: number, y2: number, index: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  
  const curveFactor = 20 * index;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  
  const normX = -dy / len;
  const normY = dx / len;
  
  const cx = mx + normX * curveFactor;
  const cy = my + normY * curveFactor;
  
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function EdgesSVG({ nodes, edges, deadlockResult, onEdgeClick, deleteMode }: EdgesSVGProps) {
  return (
    <svg className="absolute inset-0 pointer-events-none w-full h-full">
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="28"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" className="fill-edge" />
        </marker>
        <marker
          id="arrowhead-deadlock"
          markerWidth="10"
          markerHeight="7"
          refX="28"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" className="fill-edge-deadlock" />
        </marker>
      </defs>
      
      {edges.map(edge => {
        const fromNode = nodes.find(n => n.id === edge.from);
        const toNode = nodes.find(n => n.id === edge.to);
        
        if (!fromNode || !toNode) return null;
        
        // Calculate curve index for multiple edges between same nodes
        const relatedEdges = edges.filter(e => 
          (e.from === fromNode.id && e.to === toNode.id) ||
          (e.from === toNode.id && e.to === fromNode.id)
        );
        const index = relatedEdges.findIndex(e => e.id === edge.id);
        
        const pathData = getCurvePath(
          fromNode.x, 
          fromNode.y, 
          toNode.x, 
          toNode.y, 
          index
        );
        
        const isDeadlocked = deadlockResult?.cycleEdges.includes(edge.id);
        
        return (
          <g key={edge.id}>
            {/* Invisible hitbox for easier clicking */}
            <path
              d={pathData}
              fill="none"
              stroke="transparent"
              strokeWidth="20"
              className={deleteMode ? 'pointer-events-auto cursor-pointer' : ''}
              onClick={() => onEdgeClick(edge.id)}
            />
            {/* Visible edge */}
            <path
              d={pathData}
              fill="none"
              strokeWidth="2"
              markerEnd={isDeadlocked ? 'url(#arrowhead-deadlock)' : 'url(#arrowhead)'}
              className={`
                ${isDeadlocked ? 'stroke-edge-deadlock' : 'stroke-edge'}
                ${deleteMode ? 'pointer-events-auto cursor-pointer hover:stroke-destructive' : ''}
                transition-colors duration-200
              `}
              onClick={() => onEdgeClick(edge.id)}
            />
          </g>
        );
      })}
    </svg>
  );
}
