const META = {
  idle: { label: 'Idle', cls: 'bg-border-soft text-ink-3' },
  saving: { label: 'Saving…', cls: 'bg-warning-bg text-warning' },
  saved: { label: 'Saved', cls: 'bg-success-bg text-success' },
  error: { label: 'Error', cls: 'bg-danger-bg text-danger' },
};

export default function StatusPill({ status }) {
  const m = META[status] || META.idle;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium ${m.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {m.label}
    </span>
  );
}
