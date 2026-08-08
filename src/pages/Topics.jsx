import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { topics as seedTopics, topicsFilters } from '../data';
import { readSetting } from '../userSettings';
import { Button, FilterBar, PageHeader, FlameIcon, SparkleIcon, ZapIcon } from '../components';

const adminTopics = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-topics')) || [];
  } catch {
    return [];
  }
};

const topics = (() => {
  const admin = adminTopics();
  if (!admin.length) return seedTopics;
  const byId = new Map(admin.map((t) => [t.id, t]));
  return seedTopics
    .filter((t) => byId.has(t.id))
    .map((t) => {
      const a = byId.get(t.id);
      return a ? { ...t, ...a, t: t.t } : t;
    });
})();

export default function Topics() {
  const [active, setActive] = useState(() => {
    try {
      return localStorage.getItem('signal-set-topics-default-filter')
        ? JSON.parse(localStorage.getItem('signal-set-topics-default-filter'))
        : 'All';
    } catch {
      return 'All';
    }
  });
  const [following, setFollowing] = useState({});
  const showCounts = readSetting('topics-show-counts', true);
  const navigate = useNavigate();

  const shown = topics.filter((x) => {
    if (active === 'All') return true;
    if (active === 'Newly added') return !!x.isNew;
    if (active === 'Famous') return !!x.famous;
    return true;
  });

  const toggleFollow = (id) => setFollowing((f) => ({ ...f, [id]: !f[id] }));

  return (
    <>
      <PageHeader
        title="Topics"
        desc="8 topics · 1.2k articles · follow what you work on"
        action={
          <span className="font-mono text-[11.5px] text-ink-3">
            {shown.length} {shown.length === 1 ? 'topic' : 'topics'}
          </span>
        }
      />
      <FilterBar options={topicsFilters} active={active} onChange={setActive} />
      {shown.length === 0 ? (
        <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
          No topics in this filter yet.
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {shown.map((topic) => (
            <div
              key={topic.id}
              className="flex items-center gap-5 py-4 px-2 transition-colors duration-150 hover:bg-border-soft/40 cursor-pointer"
              onClick={() => navigate(`/topics/${topic.id}`)}
            >
              <div
                className="w-11 h-11 rounded-[11px] flex items-center justify-center shrink-0"
                style={{ background: topic.c + '22' }}
              >
                <ZapIcon width="20" height="20" stroke={topic.c} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[15px] font-semibold leading-tight">{topic.t}</h3>
                  {topic.isNew && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10.5px] font-semibold">
                      <SparkleIcon width="11" height="11" /> NEW
                    </span>
                  )}
                  {topic.famous && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10.5px] font-semibold dark:bg-amber-950/60 dark:text-amber-400">
                      <FlameIcon width="11" height="11" /> FAMOUS
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-ink-2 mt-1 truncate">{topic.d}</p>
                <div className="flex gap-4 mt-2 text-[11.5px] text-ink-3 font-mono">
                  {showCounts && <span>{topic.n}</span>}
                  {showCounts && <span>{topic.f} followers</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {showCounts && (
                  <div className="hidden sm:block text-right">
                    <div className="text-[15px] font-semibold font-mono">{topic.f}</div>
                    <div className="text-[11px] text-ink-3 font-mono">followers</div>
                  </div>
                )}
                <Button
                  className={
                    following[topic.id]
                      ? 'bg-transparent! text-ink-3! border border-border font-medium! text-[12.5px]!'
                      : 'bg-surface! text-blue-700! border border-blue-600/50 text-[12.5px]! hover:border-blue-600 hover:bg-blue-50'
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFollow(topic.id);
                  }}
                >
                  {following[topic.id] ? 'Following' : 'Follow'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
