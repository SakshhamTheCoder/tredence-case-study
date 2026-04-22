import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { ShieldCheck } from 'lucide-react';
import type { ApprovalNodeData } from '../../types';
import NodeLayout from './NodeLayout';

function ApprovalNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as ApprovalNodeData;
  return (
    <NodeLayout
      selected={selected}
      type="approval"
      icon={<ShieldCheck size={14} />}
      subtitle="Decision Required"
      title={d.title || 'Decision Required'}
      sourceHandle={[
        { id: 'approved' },
        { id: 'rejected' }
      ]}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Role</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.05em] text-primary border border-border px-2 py-0.5">
            {d.approverRole || 'Unassigned'}
          </span>
        </div>
        
        {d.autoApproveThreshold > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-text-muted">
              <span>Auto-Approval Chance</span>
              <span>{d.autoApproveThreshold}%</span>
            </div>
            <div className="h-1 w-full bg-surface-alt border border-border">
              <div 
                className="h-full bg-accent transition-all duration-500" 
                style={{ width: `${d.autoApproveThreshold}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex -mx-4 -mb-4 mt-4 border-t border-border bg-surface-alt/50 py-2">
          <span className="w-1/2 text-center text-[9px] font-bold uppercase tracking-widest text-success">Approve</span>
          <span className="w-1/2 text-center text-[9px] font-bold uppercase tracking-widest text-error">Reject</span>
        </div>
      </div>
    </NodeLayout>
  );
}

export default memo(ApprovalNodeComponent);
