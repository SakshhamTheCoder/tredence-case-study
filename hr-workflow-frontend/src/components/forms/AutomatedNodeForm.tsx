import type { AutomatedNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';
import { useAutomations } from '../../hooks/useAutomations';

interface Props {
  nodeId: string;
  data: AutomatedNodeData;
}

export default function AutomatedNodeForm({ nodeId, data }: Props) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const { automations, loading } = useAutomations();

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    const action = automations.find((a) => a.id === actionId);
    const params: Record<string, string> = {};
    if (action) {
      for (const p of action.params) {
        params[p] = data.actionParams?.[p] || '';
      }
    }
    updateNodeData(nodeId, { actionId, actionParams: params });
  };

  const handleParamChange = (paramKey: string, value: string) => {
    updateNodeData(nodeId, {
      actionParams: { ...data.actionParams, [paramKey]: value },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Automation Title
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => updateNodeData(nodeId, { title: e.target.value })}
          placeholder="e.g. Trigger Webhook"
          className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-text-muted">
          System Action
        </label>
        {loading ? (
          <div className="flex items-center gap-2 py-3 text-[10px] font-bold uppercase tracking-widest text-text-muted">
            <div className="h-2 w-2 animate-pulse bg-accent" />
            Connecting to service...
          </div>
        ) : (
          <select
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            className="w-full rounded-none border border-border bg-surface-alt px-3 py-2.5 text-xs font-medium text-text-primary outline-none transition focus:border-accent appearance-none"
          >
            <option value="">Select Action Type</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Dynamic parameters based on selected action */}
      {selectedAction && selectedAction.params.length > 0 && (
        <div className="pt-2">
          <label className="mb-4 block text-[10px] font-bold uppercase tracking-widest text-text-muted border-b border-border pb-2">
            Execution Parameters
          </label>
          <div className="space-y-4">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="mb-2 block text-[9px] font-bold uppercase tracking-widest text-text-muted/60">
                  {param}
                </label>
                <input
                  type="text"
                  value={data.actionParams?.[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Assign value to ${param}`}
                  className="w-full rounded-none border border-border bg-surface-alt px-3 py-2 text-xs font-medium text-text-primary placeholder:text-text-muted/30 outline-none transition focus:border-accent"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
