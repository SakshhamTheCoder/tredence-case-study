import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import type { StartNodeData } from '../../types';
import NodeLayout from './NodeLayout';

function StartNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as StartNodeData;
  return (
    <NodeLayout
      selected={selected}
      type="start"
      icon={<Play size={14} className="fill-current" />}
      subtitle="Entry Point"
      title={d.title || 'Start Process'}
      targetHandle={false}
    >
      {Object.keys(d.metadata || {}).length > 0 && (
        <div className="bg-surface-alt/50 -m-4 p-4 border-t border-border">
          <p className="text-[9px] font-medium uppercase tracking-wider text-text-muted">
            {Object.keys(d.metadata).length} Configuration Fields
          </p>
        </div>
      )}
    </NodeLayout>
  );
}

export default memo(StartNodeComponent);
