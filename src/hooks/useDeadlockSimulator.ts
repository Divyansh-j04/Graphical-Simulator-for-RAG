import { useState, useCallback } from 'react';
import { SimNode, Edge, Mode, DeadlockResult } from '@/types/deadlock';

let processCounter = 0;
let resourceCounter = 0;

export function useDeadlockSimulator() {
  const [nodes, setNodes] = useState<SimNode[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [mode, setMode] = useState<Mode>('addProcess');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [deadlockResult, setDeadlockResult] = useState<DeadlockResult | null>(null);
  const [statusMessage, setStatusMessage] = useState('Click canvas to add a process');

  const addNode = useCallback((x: number, y: number, type: 'process' | 'resource') => {
    const id = type === 'process' ? `P${++processCounter}` : `R${++resourceCounter}`;
    const newNode: SimNode = { id, type, x, y };
    setNodes(prev => [...prev, newNode]);
    setStatusMessage(`Added ${type} ${id}`);
    setDeadlockResult(null);
  }, []);

  const updateNodePosition = useCallback((id: string, x: number, y: number) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, x, y } : n));
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setEdges(prev => prev.filter(e => e.from !== id && e.to !== id));
    setStatusMessage(`Deleted ${id}`);
    setDeadlockResult(null);
  }, []);

  const createEdge = useCallback((from: string, to: string) => {
    const fromNode = nodes.find(n => n.id === from);
    const toNode = nodes.find(n => n.id === to);
    
    if (!fromNode || !toNode) return false;
    
    // Prevent same-type connections
    if (fromNode.type === toNode.type) {
      setStatusMessage('Error: Connect Process ↔ Resource only');
      return false;
    }

    const edgeId = `e-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setEdges(prev => [...prev, { id: edgeId, from, to }]);
    setStatusMessage(`Connected ${from} → ${to}`);
    setDeadlockResult(null);
    return true;
  }, [nodes]);

  const deleteEdge = useCallback((edgeId: string) => {
    setEdges(prev => prev.filter(e => e.id !== edgeId));
    setStatusMessage('Edge deleted');
    setDeadlockResult(null);
  }, []);

  const detectDeadlock = useCallback((): DeadlockResult => {
    // Build adjacency list
    const adj: Record<string, { to: string; edgeId: string }[]> = {};
    nodes.forEach(n => adj[n.id] = []);
    edges.forEach(e => adj[e.from].push({ to: e.to, edgeId: e.id }));

    const visited: Record<string, boolean> = {};
    const recStack: Record<string, boolean> = {};
    
    let cycleNodes: string[] = [];
    let cycleEdges: string[] = [];

    function dfs(nodeId: string, path: string[], edgePath: string[]): boolean {
      visited[nodeId] = true;
      recStack[nodeId] = true;

      for (const { to, edgeId } of adj[nodeId]) {
        if (!visited[to]) {
          if (dfs(to, [...path, nodeId], [...edgePath, edgeId])) {
            return true;
          }
        } else if (recStack[to]) {
          // Found cycle
          const cycleStart = path.indexOf(to);
          if (cycleStart !== -1) {
            cycleNodes = [...path.slice(cycleStart), nodeId, to];
            cycleEdges = [...edgePath.slice(cycleStart), edgeId];
          } else {
            cycleNodes = [nodeId, to];
            cycleEdges = [edgeId];
          }
          return true;
        }
      }

      recStack[nodeId] = false;
      return false;
    }

    let hasDeadlock = false;
    for (const node of nodes) {
      if (!visited[node.id]) {
        if (dfs(node.id, [], [])) {
          hasDeadlock = true;
          break;
        }
      }
    }

    const result: DeadlockResult = { hasDeadlock, cycleNodes, cycleEdges };
    setDeadlockResult(result);
    setStatusMessage(hasDeadlock ? 'DEADLOCK DETECTED! Cycle found.' : 'No deadlock detected.');
    return result;
  }, [nodes, edges]);

  const resetGraph = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
    setDeadlockResult(null);
    processCounter = 0;
    resourceCounter = 0;
    setStatusMessage('Canvas cleared');
  }, []);

  const handleCanvasClick = useCallback((x: number, y: number) => {
    if (mode === 'addProcess') {
      addNode(x, y, 'process');
    } else if (mode === 'addResource') {
      addNode(x, y, 'resource');
    } else if (mode === 'connect') {
      setSelectedNodeId(null);
      setStatusMessage('Select source node');
    }
  }, [mode, addNode]);

  const handleNodeClick = useCallback((nodeId: string) => {
    if (mode === 'delete') {
      deleteNode(nodeId);
      return;
    }

    if (mode === 'connect') {
      if (!selectedNodeId) {
        setSelectedNodeId(nodeId);
        setStatusMessage(`Source: ${nodeId}. Click target...`);
      } else if (selectedNodeId !== nodeId) {
        if (createEdge(selectedNodeId, nodeId)) {
          setSelectedNodeId(null);
        }
      } else {
        setSelectedNodeId(null);
        setStatusMessage('Selection cleared');
      }
    }
  }, [mode, selectedNodeId, deleteNode, createEdge]);

  const handleEdgeClick = useCallback((edgeId: string) => {
    if (mode === 'delete') {
      deleteEdge(edgeId);
    }
  }, [mode, deleteEdge]);

  const changeMode = useCallback((newMode: Mode) => {
    setMode(newMode);
    setSelectedNodeId(null);
    setDeadlockResult(null);
    
    const messages: Record<Mode, string> = {
      addProcess: 'Click canvas to add a process',
      addResource: 'Click canvas to add a resource',
      connect: 'Select source node, then target',
      delete: 'Click any node or edge to delete',
      select: 'Drag nodes to reposition',
    };
    setStatusMessage(messages[newMode]);
  }, []);

  return {
    nodes,
    edges,
    mode,
    selectedNodeId,
    deadlockResult,
    statusMessage,
    changeMode,
    handleCanvasClick,
    handleNodeClick,
    handleEdgeClick,
    updateNodePosition,
    detectDeadlock,
    resetGraph,
  };
}
