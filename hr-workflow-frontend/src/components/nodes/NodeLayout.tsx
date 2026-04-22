import type { ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';

interface NodeLayoutProps {
  selected?: boolean;
  type: string;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  sourceHandle?: boolean | string | { id: string }[];
  targetHandle?: boolean;
  className?: string;
}

export default function NodeLayout({
  selected,
  type,
  icon,
  title,
  subtitle,
  children,
  sourceHandle = true,
  targetHandle = true,
  className = '',
}: NodeLayoutProps) {
  return (
    <div
      className={`
        min-w-[240px] max-w-[320px] overflow-hidden border border-border bg-surface transition-all duration-300
        ${selected ? 'border-accent ring-1 ring-accent' : ''}
        ${className}
      `}
    >
      {targetHandle && (
        <Handle type="target" position={Position.Top} />
      )}

      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <div className={`node-icon h-9 w-9 node-icon-${type}`}>
          {icon}
        </div>
        <div className="min-w-0">
          {subtitle && (
            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-text-muted">
              {subtitle}
            </span>
          )}
          <span className="block text-[11px] font-bold uppercase tracking-tight text-primary truncate">
            {title}
          </span>
        </div>
      </div>

      {children && (
        <div className="p-4">
          {children}
        </div>
      )}

      {/* Handles */}
      {sourceHandle === true && (
        <Handle type="source" position={Position.Bottom} />
      )}
      
      {Array.isArray(sourceHandle) && sourceHandle.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Bottom}
          id={h.id}
          className="!bg-border !border-border"
          style={{ 
            /* Align handles at 25% and 75% to map directly to the semantic halves of the footer label row */
            left: i === 0 ? '25%' : '75%',
            background: h.id === 'approved' ? 'var(--color-success)' : h.id === 'rejected' ? 'var(--color-error)' : undefined,
            borderColor: h.id === 'approved' ? 'var(--color-success)' : h.id === 'rejected' ? 'var(--color-error)' : undefined
          }}
        />
      ))}
    </div>
  );
}
