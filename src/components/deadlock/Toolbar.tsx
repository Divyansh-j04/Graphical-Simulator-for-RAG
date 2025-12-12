import { Mode } from '@/types/deadlock';
import { 
  Circle, 
  Square, 
  Link, 
  Trash2, 
  MousePointer, 
  AlertTriangle, 
  RotateCcw 
} from 'lucide-react';

interface ToolbarProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  onDetectDeadlock: () => void;
  onReset: () => void;
}

interface ToolButtonProps {
  active?: boolean;
  variant?: 'default' | 'danger' | 'success';
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  shortcut?: string;
}

function ToolButton({ active, variant = 'default', onClick, icon, label, shortcut }: ToolButtonProps) {
  const baseStyles = "flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 w-full";
  
  const variantStyles = {
    default: active 
      ? "bg-sidebar-primary text-sidebar-primary-foreground" 
      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
    danger: "text-destructive hover:bg-destructive/10",
    success: "bg-accent text-accent-foreground hover:bg-accent/90",
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      {shortcut && (
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-sidebar-accent rounded">
          {shortcut}
        </kbd>
      )}
    </button>
  );
}

export function Toolbar({ mode, onModeChange, onDetectDeadlock, onReset }: ToolbarProps) {
  return (
    <div className="w-56 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <h1 className="text-lg font-semibold text-sidebar-foreground flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-sidebar-primary" />
          Deadlock Detector
        </h1>
        <p className="text-xs text-muted-foreground mt-1">Resource Allocation Graph</p>
      </div>

      {/* Tools Section */}
      <div className="flex-1 p-3 space-y-1">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold px-3 py-2">
          Add Nodes
        </p>
        <ToolButton
          active={mode === 'addProcess'}
          onClick={() => onModeChange('addProcess')}
          icon={<Circle className="w-4 h-4" />}
          label="Process"
          shortcut="P"
        />
        <ToolButton
          active={mode === 'addResource'}
          onClick={() => onModeChange('addResource')}
          icon={<Square className="w-4 h-4" />}
          label="Resource"
          shortcut="R"
        />
        
        <div className="h-px bg-sidebar-border my-3" />
        
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold px-3 py-2">
          Edit
        </p>
        <ToolButton
          active={mode === 'select'}
          onClick={() => onModeChange('select')}
          icon={<MousePointer className="w-4 h-4" />}
          label="Select & Move"
          shortcut="V"
        />
        <ToolButton
          active={mode === 'connect'}
          onClick={() => onModeChange('connect')}
          icon={<Link className="w-4 h-4" />}
          label="Connect"
          shortcut="C"
        />
        <ToolButton
          active={mode === 'delete'}
          onClick={() => onModeChange('delete')}
          icon={<Trash2 className="w-4 h-4" />}
          label="Delete"
          shortcut="D"
        />
      </div>

      {/* Actions */}
      <div className="p-3 border-t border-sidebar-border space-y-2">
        <button
          onClick={onDetectDeadlock}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <AlertTriangle className="w-4 h-4" />
          Detect Deadlock
        </button>
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Clear Canvas
        </button>
      </div>
    </div>
  );
}
