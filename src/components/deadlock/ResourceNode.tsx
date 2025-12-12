import { useRef, useEffect } from 'react';
import { SimNode } from '@/types/deadlock';

interface ResourceNodeProps {
  node: SimNode;
  isSelected: boolean;
  isDeadlocked: boolean;
  isDraggable: boolean;
  onClick: () => void;
  onDrag: (x: number, y: number) => void;
}

export function ResourceNode({ 
  node, 
  isSelected, 
  isDeadlocked, 
  isDraggable,
  onClick, 
  onDrag 
}: ResourceNodeProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const element = nodeRef.current;
    if (!element || !isDraggable) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      isDragging.current = true;
      e.preventDefault();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const canvas = element.parentElement;
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      onDrag(x, y);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    element.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggable, onDrag]);

  const stateClass = isDeadlocked 
    ? 'node-glow-deadlock' 
    : isSelected 
      ? 'node-glow-selected' 
      : 'node-shadow';

  return (
    <div
      ref={nodeRef}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`
        absolute w-12 h-12 rounded-md
        flex items-center justify-center
        font-mono font-semibold text-sm
        bg-resource border-2 border-resource-border text-resource-text
        cursor-pointer select-none
        transition-shadow duration-200
        ${stateClass}
        ${isDraggable ? 'cursor-move' : ''}
      `}
      style={{
        left: node.x - 24,
        top: node.y - 24,
      }}
    >
      {node.id}
    </div>
  );
}
