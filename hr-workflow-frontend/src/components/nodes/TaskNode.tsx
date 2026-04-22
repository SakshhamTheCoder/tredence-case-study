import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { ClipboardList, User, CalendarDays } from 'lucide-react';
import type { TaskNodeData } from '../../types';
import NodeLayout from './NodeLayout';

function TaskNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as TaskNodeData;
  return (
    <NodeLayout
      selected={selected}
      type="task"
      icon={<ClipboardList size={14} />}
      subtitle="Manual Task"
      title={d.title || 'Action Step'}
    >
      <div className="space-y-4">
        {d.description ? (
          <p className="text-[11px] leading-relaxed text-text-secondary line-clamp-3">
            {d.description}
          </p>
        ) : (
          <p className="text-[10px] italic font-medium uppercase tracking-wider text-text-muted/40 text-center py-2">
            No Description
          </p>
        )}
        
        <div className="flex flex-col gap-2">
          {d.assignee && (
            <div className="flex items-center gap-2 border-l-2 border-border pl-3 py-0.5">
              <User size={10} className="text-text-muted" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">
                {d.assignee}
              </span>
            </div>
          )}
          {d.dueDate && (
            <div className="flex items-center gap-2 border-l-2 border-border pl-3 py-0.5">
              <CalendarDays size={10} className="text-text-muted" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">
                {d.dueDate}
              </span>
            </div>
          )}
        </div>
      </div>
    </NodeLayout>
  );
}

export default memo(TaskNodeComponent);
