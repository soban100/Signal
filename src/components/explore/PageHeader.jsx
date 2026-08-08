export default function PageHeader({ title, desc, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 pb-6">
      <div className="min-w-0">
        <h1 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-.01em]">{title}</h1>
        {desc && (
          <div className="text-ink-3 text-[13.5px] mt-1.5">
            {desc}
          </div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
