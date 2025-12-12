import { useEffect } from 'react';
import { useDeadlockSimulator } from '@/hooks/useDeadlockSimulator';
import { Toolbar } from './deadlock/Toolbar';
import { Canvas } from './deadlock/Canvas';
import { StatusBar } from './deadlock/StatusBar';
import { Legend } from './deadlock/Legend';
import { Mode } from '@/types/deadlock';

export function DeadlockSimulator() {
  const {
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
  } = useDeadlockSimulator();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      const shortcuts: Record<string, Mode> = {
        'p': 'addProcess',
        'r': 'addResource',
        'c': 'connect',
        'd': 'delete',
        'v': 'select',
      };
      
      const key = e.key.toLowerCase();
      if (shortcuts[key]) {
        e.preventDefault();
        changeMode(shortcuts[key]);
      }
      
      if (e.key === 'Enter') {
        e.preventDefault();
        detectDeadlock();
      }
      
      if (e.key === 'Escape') {
        changeMode('select');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeMode, detectDeadlock]);

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="flex flex-1 overflow-hidden">
        <Toolbar
          mode={mode}
          onModeChange={changeMode}
          onDetectDeadlock={detectDeadlock}
          onReset={resetGraph}
        />
        <div className="flex-1 flex flex-col relative">
          <Canvas
            nodes={nodes}
            edges={edges}
            mode={mode}
            selectedNodeId={selectedNodeId}
            deadlockResult={deadlockResult}
            onCanvasClick={handleCanvasClick}
            onNodeClick={handleNodeClick}
            onEdgeClick={handleEdgeClick}
            onNodeDrag={updateNodePosition}
          />
          <Legend />
        </div>
      </div>
      <StatusBar
        message={statusMessage}
        deadlockResult={deadlockResult}
        nodeCount={nodes.length}
        edgeCount={edges.length}
      />
    </div>
  );
}
