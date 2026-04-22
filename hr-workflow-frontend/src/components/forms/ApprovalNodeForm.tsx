import type { ApprovalNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';

interface Props {
  nodeId: string;
  data: ApprovalNodeData;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CTO'];

export default function ApprovalNodeForm({ nodeId, data }: Props) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Decision Title
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => updateNodeData(nodeId, { title: e.target.value })}
          placeholder="e.g. Finance Review"
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Designated Approver
        </label>
        <select
          value={data.approverRole}
          onChange={(e) =>
            updateNodeData(nodeId, { approverRole: e.target.value })
          }
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary outline-none transition focus:border-accent appearance-none"
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Auto-Approval Threshold (%)
        </label>
        <input
          type="number"
          min={0}
          max={100}
          value={data.autoApproveThreshold}
          onChange={(e) =>
            updateNodeData(nodeId, {
              autoApproveThreshold: Number(e.target.value),
            })
          }
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary outline-none transition focus:border-accent"
        />
        <p className="mt-2 text-[9px] font-medium uppercase tracking-wider text-text-muted/70">
          Probability of automatic system approval during simulation execution
        </p>
      </div>

      <div className="rounded-none border border-border bg-surface-alt p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted flex items-start gap-2">
          <span className="text-accent">ℹ</span>
          <span>
            This node logic requires two exit paths: <span className="text-success">Approved</span> and <span className="text-error">Rejected</span>.
          </span>
        </p>
      </div>
    </div>
  );
}
