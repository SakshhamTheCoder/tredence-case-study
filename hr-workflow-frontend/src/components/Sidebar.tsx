import {
  Play,
  ClipboardList,
  ShieldCheck,
  Zap,
  Flag,
} from 'lucide-react';
import { NODE_TYPE_CONFIG, type WorkflowNodeType } from '../types';

const ICONS: Record<WorkflowNodeType, React.ReactNode> = {
  start: <Play size={16} />,
  task: <ClipboardList size={16} />,
  approval: <ShieldCheck size={16} />,
  automated: <Zap size={16} />,
  end: <Flag size={16} />,
};

const NODE_ORDER: WorkflowNodeType[] = [
  'start',
  'task',
  'approval',
  'automated',
  'end',
];

export default function Sidebar() {
  const onDragStart = (
    event: React.DragEvent,
    nodeType: WorkflowNodeType,
  ) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="flex h-full w-full flex-col bg-surface">
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
          Node Palette
        </h2>
      </div>

      <div className="flex flex-col gap-px overflow-y-auto">
        {NODE_ORDER.map((type) => {
          const config = NODE_TYPE_CONFIG[type];
          return (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, type)}
              className="group flex cursor-grab items-center gap-4 border-b border-border bg-surface p-5 transition-all hover:bg-surface-hover active:cursor-grabbing"
            >
              <div className={`node-icon h-10 w-10 node-icon-${type}`}>
                {ICONS[type]}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold uppercase tracking-tight text-primary">
                  {config.label}
                </p>
                <p className="truncate text-[10px] font-medium text-text-muted uppercase">
                  {config.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
