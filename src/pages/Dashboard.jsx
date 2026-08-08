import { authors, grads, learningProgress, stats, trending, ph } from '../data';
import { AnalyticsChart, ContinueCard, DashHead, FollowingList, ProgressPanel, StatCard } from '../components';

export default function Dashboard({ dark, onToggleDark }) {
  return (
    <>
      <DashHead title="Welcome back, Maya" dark={dark} onToggleDark={onToggleDark} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-9 lg:grid-cols-2">
        {stats.map((s) => (
          <StatCard key={s.l} label={s.l} value={s.v} delta={s.d} color={s.c} icon={s.icon} />
        ))}
      </div>

      <AnalyticsChart />

      <div className="grid grid-cols-1 gap-[22px] mt-9 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="flex items-end justify-between gap-5 mb-[26px]">
            <h2 style={{ fontSize: 17 }} className="font-display text-[25px] font-semibold tracking-[-0.01em]">
              Continue reading
            </h2>
          </div>
          {trending.concat(trending).slice(0, 4).map((t, i) => (
            <ContinueCard
              key={t.title + i}
              title={t.title}
              progress={30 + i * 20}
              gradient={ph(grads[i % grads.length][0], grads[i % grads.length][1])}
            />
          ))}
        </div>
        <div>
          <ProgressPanel title="Learning progress" items={learningProgress} />
          <FollowingList authors={authors.slice(0, 3)} />
        </div>
      </div>
    </>
  );
}
