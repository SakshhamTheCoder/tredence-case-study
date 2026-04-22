import type { EndNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';

interface Props {
  nodeId: string;
  data: EndNodeData;
}

export default function EndNodeForm({ nodeId, data }: Props) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Exit Point Name
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => updateNodeData(nodeId, { title: e.target.value })}
          placeholder="e.g. Success Exit"
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Completion Message
        </label>
        <textarea
          value={data.endMessage}
          onChange={(e) =>
            updateNodeData(nodeId, { endMessage: e.target.value })
          }
          rows={4}
          placeholder="Acknowledgment message for the user..."
          className="w-full resize-none rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Execution Summary
        </label>
        <button
          type="button"
          onClick={() =>
            updateNodeData(nodeId, { showSummary: !data.showSummary })
          }
          className={`relative h-5 w-10 rounded-none border transition-all ${
            data.showSummary ? 'bg-accent border-accent' : 'bg-surface border-border'
          }`}
        >
          <span
            className={`absolute left-0 top-0 h-full w-4 bg-white transition-transform border border-transparent ${
              data.showSummary ? 'translate-x-[22px]' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
}
