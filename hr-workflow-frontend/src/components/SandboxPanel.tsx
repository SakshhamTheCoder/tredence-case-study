import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Play,
  ShieldCheck,
  ChevronDown,
  Loader2,
  FlaskConical,
} from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';
import { useSimulation } from '../hooks/useSimulation';

const STATUS_CONFIG = {
  success: {
    icon: CheckCircle,
    color: '#22c55e',
    bg: 'bg-[#22c55e]/10',
    border: 'border-[#22c55e]/30',
  },
  warning: {
    icon: AlertTriangle,
    color: '#f59e0b',
    bg: 'bg-[#f59e0b]/10',
    border: 'border-[#f59e0b]/30',
  },
  error: {
    icon: XCircle,
    color: '#ef4444',
    bg: 'bg-[#ef4444]/10',
    border: 'border-[#ef4444]/30',
  },
  skipped: {
    icon: XCircle,
    color: '#64748b',
    bg: 'bg-[#64748b]/10',
    border: 'border-[#64748b]/30',
  },
};

export default function SandboxPanel() {
  const isSandboxOpen = useWorkflowStore((s) => s.isSandboxOpen);
  const setSandboxOpen = useWorkflowStore((s) => s.setSandboxOpen);
  const simulationResult = useWorkflowStore((s) => s.simulationResult);
  const validationResult = useWorkflowStore((s) => s.validationResult);
  const { runSimulation, runValidation, simLoading, valLoading } =
    useSimulation();

  if (!isSandboxOpen) return null;

  return (
    <div className="flex h-full w-full flex-col bg-surface border-t border-border">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-muted">
          Workflow Sandbox
        </h3>
        <div className="flex items-center gap-3">
          <button
            onClick={runValidation}
            disabled={valLoading}
            className="flex items-center gap-2 rounded-none border border-border px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-text-secondary transition-all hover:border-accent hover:text-primary disabled:opacity-50"
          >
            {valLoading ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <ShieldCheck size={12} />
            )}
            Validate
          </button>
          <button
            onClick={runSimulation}
            disabled={simLoading}
            className="flex items-center gap-2 rounded-none border border-accent bg-accent px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white transition-all hover:bg-accent-light disabled:opacity-50"
          >
            {simLoading ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Play size={12} />
            )}
            Simulate
          </button>
          <button
            onClick={() => setSandboxOpen(false)}
            className="rounded-none border border-transparent p-1 text-text-muted transition hover:border-border hover:text-primary"
          >
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Validation results */}
        {validationResult && (
          <div className="mb-8">
            <h4 className="mb-4 text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Validation Result
            </h4>
            <div
              className={`rounded-none border p-4 ${validationResult.valid
                  ? 'border-success/50 bg-success/5'
                  : 'border-error/50 bg-error/5'
                }`}
            >
              <div className="flex items-center gap-3">
                {validationResult.valid ? (
                  <CheckCircle size={14} className="text-success" />
                ) : (
                  <XCircle size={14} className="text-error" />
                )}
                <span
                  className={`text-[11px] font-bold uppercase tracking-tight ${validationResult.valid ? 'text-success' : 'text-error'
                    }`}
                >
                  {validationResult.valid ? 'Active: Ready for deployment' : 'System: Critical Issues Found'}
                </span>
              </div>
              {validationResult.errors.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-error/10 pt-3">
                  {validationResult.errors.map((err, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[11px] font-medium text-error"
                    >
                      <span className="mt-0.5 opacity-50">•</span>
                      {err}
                    </li>
                  ))}
                </ul>
              )}
              {validationResult.warnings.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-warning/10 pt-3">
                  {validationResult.warnings.map((w, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[11px] font-medium text-warning"
                    >
                      <span className="mt-0.5">!</span>
                      {w}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {simulationResult && (
          <div>
            <h4 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Execution Timeline
            </h4>

            {simulationResult.errors.length > 0 && (
              <div className="mb-6 rounded-none border border-error/50 bg-error/5 p-4">
                <ul className="space-y-2">
                  {simulationResult.errors.map((err, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[11px] font-medium text-error"
                    >
                      <XCircle size={12} className="mt-0.5 flex-shrink-0" />
                      {err}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {simulationResult.steps.length > 0 && (
              <div className="relative ml-4 border-l-2 border-border pl-8">
                {simulationResult.steps.map((step, i) => {
                  const cfg = STATUS_CONFIG[step.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.success;
                  const Icon = cfg.icon;
                  return (
                    <div key={i} className="relative mb-6 last:mb-0">
                      <div
                        className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-none border border-border bg-surface"
                      >
                        <Icon size={12} style={{ color: cfg.color }} />
                      </div>
                      <div
                        className="rounded-none border border-border bg-surface-alt p-4 transition-all hover:bg-surface"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="rounded-none border border-border px-2 py-0.5 text-[9px] font-bold uppercase tracking-tighter text-text-muted"
                          >
                            {step.nodeType}
                          </span>
                          <span className="text-[12px] font-bold uppercase tracking-tight text-primary">
                            {step.title}
                          </span>
                        </div>
                        <p className="mt-2 text-[11px] font-medium leading-relaxed text-text-secondary">
                          {step.message}
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-text-muted/60">
                          <div className="h-px w-4 bg-border" />
                          {new Date(step.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {!simulationResult && !validationResult && (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-none border border-border bg-surface-alt">
              <FlaskConical size={32} className="text-text-muted opacity-30" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
