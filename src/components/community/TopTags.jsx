import Tag from '../ui/Tag';

export default function TopTags({ tags, onSelect }) {
  return (
    <div className="rounded-[14px] border border-border p-4">
      <h5 className="mb-3.5 font-mono text-[12px] font-medium uppercase tracking-[.05em] text-ink-3">Top tags</h5>
      <div className="flex flex-wrap gap-2" style={{ flexWrap: 'wrap', margin: 0 }}>
        {tags.map((t) => (
          <Tag key={t} onClick={() => onSelect?.(t)}>
            {t}
          </Tag>
        ))}
      </div>
    </div>
  );
}
