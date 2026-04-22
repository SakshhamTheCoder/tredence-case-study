import { Plus, X } from 'lucide-react';

interface KeyValueEditorProps {
  label: string;
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
}

export default function KeyValueEditor({
  label,
  value,
  onChange,
}: KeyValueEditorProps) {
  const entries = Object.entries(value);

  const handleAdd = () => {
    onChange({ ...value, '': '' });
  };

  const handleRemove = (oldKey: string) => {
    const next = { ...value };
    delete next[oldKey];
    onChange(next);
  };

  const handleKeyChange = (oldKey: string, newKey: string) => {
    const entries = Object.entries(value);
    const updated: Record<string, string> = {};
    for (const [k, v] of entries) {
      updated[k === oldKey ? newKey : k] = v;
    }
    onChange(updated);
  };

  const handleValueChange = (key: string, newValue: string) => {
    onChange({ ...value, [key]: newValue });
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{label}</label>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 rounded-none border border-border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-text-secondary hover:border-accent hover:text-primary transition"
        >
          <Plus size={10} /> Add Field
        </button>
      </div>

      {entries.length === 0 && (
        <p className="text-[10px] italic text-text-muted/60">No entries</p>
      )}

      <div className="space-y-1">
        {entries.map(([k, v], idx) => (
          <div key={idx} className="flex items-center gap-1">
            <input
              type="text"
              value={k}
              onChange={(e) => handleKeyChange(k, e.target.value)}
              placeholder="Label"
              className="w-1/2 rounded-none border border-border bg-surface-alt px-2 py-1.5 text-[11px] font-medium text-text-primary placeholder:text-text-muted/30 outline-none focus:border-accent"
            />
            <input
              type="text"
              value={v}
              onChange={(e) => handleValueChange(k, e.target.value)}
              placeholder="Value"
              className="w-1/2 rounded-none border border-border bg-surface-alt px-2 py-1.5 text-[11px] font-medium text-text-primary placeholder:text-text-muted/30 outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => handleRemove(k)}
              className="flex-shrink-0 rounded-none border border-transparent p-1 text-text-muted hover:border-error/30 hover:text-error transition"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
