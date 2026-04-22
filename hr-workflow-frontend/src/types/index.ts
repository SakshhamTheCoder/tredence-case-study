
export interface StartNodeData {
  title: string;
  metadata: Record<string, string>;
  [key: string]: unknown;
}

export interface TaskNodeData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
  [key: string]: unknown;
}

export interface ApprovalNodeData {
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
  [key: string]: unknown;
}

export interface AutomatedNodeData {
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
  [key: string]: unknown;
}

export interface EndNodeData {
  title: string;
  endMessage: string;
  showSummary: boolean;
  [key: string]: unknown;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;


export type WorkflowNodeType =
  | 'start'
  | 'task'
  | 'approval'
  | 'automated'
  | 'end';

export const NODE_TYPE_CONFIG: Record<
  WorkflowNodeType,
  { label: string; description: string; color: string; icon: string }
> = {
  start: {
    label: 'Start',
    description: 'Workflow entry point',
    color: '#22c55e',
    icon: 'Play',
  },
  task: {
    label: 'Task',
    description: 'Human task step',
    color: '#3b82f6',
    icon: 'ClipboardList',
  },
  approval: {
    label: 'Approval',
    description: 'Manager / HR approval',
    color: '#f59e0b',
    icon: 'ShieldCheck',
  },
  automated: {
    label: 'Automated',
    description: 'System-triggered action',
    color: '#a855f7',
    icon: 'Zap',
  },
  end: {
    label: 'End',
    description: 'Workflow completion',
    color: '#ef4444',
    icon: 'Flag',
  },
};


export function getDefaultNodeData(type: WorkflowNodeType): WorkflowNodeData {
  switch (type) {
    case 'start':
      return { title: 'Start', metadata: {} };
    case 'task':
      return {
        title: '',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: {},
      };
    case 'approval':
      return { title: '', approverRole: 'Manager', autoApproveThreshold: 0 };
    case 'automated':
      return { title: '', actionId: '', actionParams: {} };
    case 'end':
      return { title: 'End', endMessage: 'Workflow completed', showSummary: false };
  }
}


export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  title: string;
  status: 'success' | 'warning' | 'error' | 'skipped';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}


export interface SerializedNode {
  id: string;
  type: string;
  data: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface SerializedEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string | null;
  targetHandle?: string | null;
}

export interface WorkflowJSON {
  nodes: SerializedNode[];
  edges: SerializedEdge[];
}
