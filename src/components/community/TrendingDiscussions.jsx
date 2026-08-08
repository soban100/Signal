import Eyebrow from '../ui/Eyebrow';

export default function TrendingDiscussions({ items, limit = 3 }) {
  return (
    <div className="rounded-[14px] border border-border p-4" style={{ marginBottom: 18 }}>
      <h5 className="mb-3.5 font-mono text-[12px] font-medium uppercase tracking-[.05em] text-ink-3">Trending discussions</h5>
      {items.slice(0, limit).map((item, i) => (
        <div className="flex items-start gap-2.5 border-b border-border-soft py-2.5 last:border-none" key={item.t}>
          <span className="eyebrow" style={{ width: 16 }}>
            {i + 1}
          </span>
          <p style={{ fontSize: 12.5, fontWeight: 500, lineHeight: 1.5 }}>{item.t}</p>
        </div>
      ))}
    </div>
  );
}
