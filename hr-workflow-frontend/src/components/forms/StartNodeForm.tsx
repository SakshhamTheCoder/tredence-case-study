import type { StartNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';
import KeyValueEditor from './KeyValueEditor';

interface Props {
  nodeId: string;
  data: StartNodeData;
}

export default function StartNodeForm({ nodeId, data }: Props) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Entry Point Name
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => updateNodeData(nodeId, { title: e.target.value })}
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary outline-none transition focus:border-accent"
          placeholder="e.g. Onboarding Start"
        />
      </div>

      <KeyValueEditor
        label="Metadata"
        value={data.metadata || {}}
        onChange={(metadata) => updateNodeData(nodeId, { metadata })}
      />
    </div>
  );
}
