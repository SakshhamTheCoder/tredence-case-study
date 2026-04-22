import { useEffect, useRef } from 'react';
import {
  Download,
  Upload,
  Trash2,
  FlaskConical,
  Workflow,
  Undo2,
  Redo2,
} from 'lucide-react';
import { useWorkflowStore } from '../store/workflowStore';
import type { WorkflowJSON } from '../types';

export default function Header() {
  const getWorkflowJSON = useWorkflowStore((s) => s.getWorkflowJSON);
  const importWorkflow = useWorkflowStore((s) => s.importWorkflow);
  const clearWorkflow = useWorkflowStore((s) => s.clearWorkflow);
  const isSandboxOpen = useWorkflowStore((s) => s.isSandboxOpen);
  const setSandboxOpen = useWorkflowStore((s) => s.setSandboxOpen);
  
  const undo = useWorkflowStore((s) => s.undo);
  const redo = useWorkflowStore((s) => s.redo);
  const canUndo = useWorkflowStore((s) => s.canUndo);
  const canRedo = useWorkflowStore((s) => s.canRedo);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey;
      if (isMod && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (isMod && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const handleExport = () => {
    const json = getWorkflowJSON();
    const blob = new Blob([JSON.stringify(json, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target?.result as string) as WorkflowJSON;
        importWorkflow(json);
      } catch {
        alert('Invalid workflow JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-accent">
          <Workflow size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-primary uppercase">
            HR Workflow Designer
          </h1>
          <p className="text-[10px] font-medium text-text-muted uppercase tracking-widest">
            Visual workflow builder
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 mr-2">
          <button
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="p-2 text-text-secondary hover:text-primary disabled:opacity-30 transition-all"
          >
            <Undo2 size={16} />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            className="p-2 text-text-secondary hover:text-primary disabled:opacity-30 transition-all"
          >
            <Redo2 size={16} />
          </button>
        </div>

        <button
          onClick={() => setSandboxOpen(!isSandboxOpen)}
          className={`flex items-center gap-1.5 rounded-none px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all border ${
            isSandboxOpen
              ? 'bg-accent text-white border-accent'
              : 'border-border text-text-secondary hover:border-accent hover:text-primary'
          }`}
        >
          <FlaskConical size={14} />
          Sandbox
        </button>

        <div className="mx-2" />

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 rounded-none border border-border px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-text-secondary transition-all hover:border-accent hover:text-primary"
        >
          <Download size={14} />
          Export
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 rounded-none border border-border px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-text-secondary transition-all hover:border-accent hover:text-primary"
        >
          <Upload size={14} />
          Import
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />

        <button
          onClick={clearWorkflow}
          className="flex items-center gap-1.5 rounded-none border border-error/50 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-error transition-all hover:bg-error/5 hover:border-error"
        >
          <Trash2 size={14} />
          Clear
        </button>
      </div>
    </header>
  );
}
