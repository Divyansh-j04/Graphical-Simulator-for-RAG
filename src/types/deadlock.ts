export type NodeType = 'process' | 'resource';

export interface SimNode {
  id: string;
  type: NodeType;
  x: number;
  y: number;
}

export interface Edge {
  id: string;
  from: string;
  to: string;
}

export type Mode = 'addProcess' | 'addResource' | 'connect' | 'delete' | 'select';

export interface DeadlockResult {
  hasDeadlock: boolean;
  cycleNodes: string[];
  cycleEdges: string[];
}
