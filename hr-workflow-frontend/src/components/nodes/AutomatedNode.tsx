import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';
import type { AutomatedNodeData } from '../../types';
import NodeLayout from './NodeLayout';

function AutomatedNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as AutomatedNodeData;
  return (
    <NodeLayout
      selected={selected}
      type="automated"
      icon={<Zap size={14} />}
      subtitle="System Logic"
      title={d.title || 'Automated Step'}
    >
      <div className="space-y-4">
        {d.actionId ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-l-2 border-border pl-3 py-0.5">
              <Zap size={10} className="text-text-muted" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                {d.actionId}
              </span>
            </div>
            {d.actionParams && Object.keys(d.actionParams).length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(d.actionParams).map(p => (
                  <span key={p} className="text-[9px] px-2 py-0.5 rounded-none bg-surface-alt text-text-muted border border-border font-bold uppercase tracking-tighter">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center py-2 opacity-50">
            <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted italic">
              Config Required
            </p>
          </div>
        )}
      </div>
    </NodeLayout>
  );
}

export default memo(AutomatedNodeComponent);
