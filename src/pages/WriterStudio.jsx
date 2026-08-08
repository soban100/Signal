import { stats } from '../data';
import { Button, PageHeader, RelatedList, StatCard } from '../components';

const recentDrafts = [
  { n: '1', text: 'Why your read-through cache serves stale data' },
  { n: '2', text: 'React Server Components: what actually renders where' },
  { n: '3', text: 'Negotiating your first staff engineer offer' },
];

export default function WriterStudio() {
  return (
    <>
      <PageHeader
        title="Writer Studio"
        desc="Draft, review and ship your best work"
        action={<Button variant="grad">+ New draft</Button>}
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.l} label={s.l} value={s.v} delta={s.d} color={s.c} icon={s.icon} />
        ))}
      </div>
      <div className="flex items-center justify-between mt-8 mb-4">
        <h2 style={{ fontSize: 17 }}>Recent drafts</h2>
      </div>
      <div style={{ maxWidth: 640 }}>
        <RelatedList title="In progress" items={recentDrafts} />
      </div>
    </>
  );
}
