import { DeadlockResult } from '@/types/deadlock';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface StatusBarProps {
  message: string;
  deadlockResult: DeadlockResult | null;
  nodeCount: number;
  edgeCount: number;
}

export function StatusBar({ message, deadlockResult, nodeCount, edgeCount }: StatusBarProps) {
  const getIcon = () => {
    if (deadlockResult?.hasDeadlock) {
      return <AlertTriangle className="w-4 h-4 text-destructive" />;
    }
    if (deadlockResult && !deadlockResult.hasDeadlock) {
      return <CheckCircle className="w-4 h-4 text-accent" />;
    }
    return <Info className="w-4 h-4 text-muted-foreground" />;
  };

  const getMessageStyle = () => {
    if (deadlockResult?.hasDeadlock) return 'text-destructive font-semibold';
    if (deadlockResult && !deadlockResult.hasDeadlock) return 'text-accent font-semibold';
    return 'text-muted-foreground';
  };

  return (
    <div className="h-10 bg-card border-t border-border flex items-center justify-between px-4 text-sm">
      <div className="flex items-center gap-2">
        {getIcon()}
        <span className={getMessageStyle()}>{message}</span>
      </div>
      
      <div className="flex items-center gap-4 text-muted-foreground">
        <span>Nodes: <strong className="text-foreground">{nodeCount}</strong></span>
        <span>Edges: <strong className="text-foreground">{edgeCount}</strong></span>
      </div>
    </div>
  );
}
