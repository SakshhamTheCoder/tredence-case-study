import type { TaskNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';
import KeyValueEditor from './KeyValueEditor';

interface Props {
  nodeId: string;
  data: TaskNodeData;
}

export default function TaskNodeForm({ nodeId, data }: Props) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Task Name <span className="text-error">*</span>
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => updateNodeData(nodeId, { title: e.target.value })}
          placeholder="e.g. Identity Verification"
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Process Description
        </label>
        <textarea
          value={data.description}
          onChange={(e) =>
            updateNodeData(nodeId, { description: e.target.value })
          }
          rows={4}
          placeholder="Detailed instructions for this step..."
          className="w-full resize-none rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
            Assigned Owner
          </label>
          <input
            type="text"
            value={data.assignee}
            onChange={(e) =>
              updateNodeData(nodeId, { assignee: e.target.value })
            }
            placeholder="Name or Role"
            className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
          />
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
            Internal Deadline
          </label>
          <input
            type="date"
            value={data.dueDate}
            onChange={(e) =>
              updateNodeData(nodeId, { dueDate: e.target.value })
            }
            className="w-full rounded-none border border-border bg-surface-alt px-3 py-2 text-xs font-medium text-text-primary outline-none transition focus:border-accent"
          />
        </div>
      </div>

      <div className="pt-2">
        <KeyValueEditor
          label="Data Parameters"
          value={data.customFields || {}}
          onChange={(customFields) => updateNodeData(nodeId, { customFields })}
        />
      </div>
    </div>
  );
}
