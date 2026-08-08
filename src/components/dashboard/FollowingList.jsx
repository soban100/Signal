import Avatar from '../ui/Avatar';

export default function FollowingList({ authors, title = 'Following' }) {
  return (
    <div className="bg-surface border border-border rounded-m p-5 mb-[18px]">
      <h5 className="text-[12px] uppercase tracking-[.05em] text-ink-3 mb-4 font-mono font-medium">{title}</h5>
      {authors.map((a) => (
        <div key={a.c} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Avatar initials={a.c} size={28} />
          <div style={{ fontSize: 12.5, fontWeight: 600 }}>{a.n}</div>
        </div>
      ))}
    </div>
  );
}
