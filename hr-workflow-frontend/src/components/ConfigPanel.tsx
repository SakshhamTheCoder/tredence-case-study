import { X, Trash2 } from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';
import { NODE_TYPE_CONFIG, type WorkflowNodeType } from '../types';
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '../types';
import StartNodeForm from './forms/StartNodeForm';
import TaskNodeForm from './forms/TaskNodeForm';
import ApprovalNodeForm from './forms/ApprovalNodeForm';
import AutomatedNodeForm from './forms/AutomatedNodeForm';
import EndNodeForm from './forms/EndNodeForm';

export default function ConfigPanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <aside className="flex h-full w-full flex-col items-center justify-center bg-surface p-8">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-none border border-border bg-surface-alt">
            <span className="text-2xl filter grayscale opacity-50">🖱️</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-muted">No Node Selected</p>
          <p className="mt-2 text-[10px] font-medium text-text-muted/60 uppercase tracking-widest">
            Select an element to configure
          </p>
        </div>
      </aside>
    );
  }

  const nodeType = selectedNode.type as WorkflowNodeType;
  const config = NODE_TYPE_CONFIG[nodeType];

  const renderForm = () => {
    const id = selectedNode.id;
    const data = selectedNode.data;
    switch (nodeType) {
      case 'start':
        return <StartNodeForm nodeId={id} data={data as unknown as StartNodeData} />;
      case 'task':
        return <TaskNodeForm nodeId={id} data={data as unknown as TaskNodeData} />;
      case 'approval':
        return <ApprovalNodeForm nodeId={id} data={data as unknown as ApprovalNodeData} />;
      case 'automated':
        return <AutomatedNodeForm nodeId={id} data={data as unknown as AutomatedNodeData} />;
      case 'end':
        return <EndNodeForm nodeId={id} data={data as unknown as EndNodeData} />;
      default:
        return <p className="text-xs text-text-muted">Unknown node type</p>;
    }
  };

  return (
    <aside className="flex h-full w-full flex-col bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className="h-2 w-2 rounded-none"
            style={{ backgroundColor: config.color }}
          />
          <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary">
            Configure {config.label}
          </h3>
        </div>
        <button
          onClick={() => setSelectedNode(null)}
          className="rounded-none border border-transparent p-1 text-text-muted transition hover:border-border hover:text-primary"
        >
          <X size={16} />
        </button>
      </div>

      {/* Form body */}
      <div className="flex-1 overflow-y-auto p-4">{renderForm()}</div>

      {/* Footer */}
      <div className="border-t border-border p-6">
        <button
          onClick={() => {
            deleteNode(selectedNode.id);
            setSelectedNode(null);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-none border border-error/50 px-3 py-2.5 text-[11px] font-bold uppercase tracking-widest text-error transition-all hover:bg-error/5 hover:border-error"
        >
          <Trash2 size={14} />
          Remove Node
        </button>
      </div>
    </aside>
  );
}
