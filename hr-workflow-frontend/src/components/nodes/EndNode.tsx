import { memo } from 'react';
import { type NodeProps } from '@xyflow/react';
import { Flag } from 'lucide-react';
import type { EndNodeData } from '../../types';
import NodeLayout from './NodeLayout';

function EndNodeComponent({ data, selected }: NodeProps) {
  const d = data as unknown as EndNodeData;
  return (
    <NodeLayout
      selected={selected}
      type="end"
      icon={<Flag size={14} className="fill-current" />}
      subtitle="Exit Point"
      title={d.title || 'Workflow End'}
      sourceHandle={false}
    >
      {d.endMessage && (
        <div className="bg-surface-alt/50 -m-4 p-4 border-t border-border">
          <p className="text-[10px] font-medium text-text-secondary leading-normal italic">
            "{d.endMessage}"
          </p>
        </div>
      )}
    </NodeLayout>
  );
}

export default memo(EndNodeComponent);
