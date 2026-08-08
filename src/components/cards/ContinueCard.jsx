export default function ContinueCard({ title, progress, gradient, tag, time, onClick }) {
  return (
    <div className="flex gap-3.5 p-3.5 border border-border rounded-[14px] mb-2.5 items-center bg-surface" onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <div className="absolute inset-0 w-[70px] h-14 rounded-[10px] shrink-0" style={{ background: gradient }} />
      <div>
        <h4 className="text-[13.5px] font-semibold">{title}</h4>
        {(tag || time) && (
          <div className="flex items-center gap-[9px] mt-1.5">
            {tag && <span className={`text-[10px] font-semibold px-[9px] py-[3px] rounded-full font-mono tracking-[.03em] uppercase ${tag.toLowerCase() === 'article' ? 'bg-success-bg text-success' : 'bg-blue-50 text-blue-700'}`}>{tag}</span>}
            {time && <span className="text-[11px] text-ink-3 font-mono">{time}</span>}
          </div>
        )}
        {typeof progress === 'number' ? (
          <div className="h-1 bg-border-soft rounded-[3px] mt-2 w-[140px] overflow-hidden">
            <i className="block h-full bg-linear-to-r from-blue-600 via-violet to-cyan" style={{ width: `${progress}%` }} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
