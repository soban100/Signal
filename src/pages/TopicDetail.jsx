import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { exploreData, topics } from '../data';
import { Button, ChevronLeftIcon, FlameIcon, SparkleIcon, ZapIcon } from '../components';

export default function TopicDetail({ onOpenPost }) {
  const { topicId } = useParams();
  const [following, setFollowing] = useState(false);
  const navigate = useNavigate();

  const topic = topics.find((t) => t.id === topicId);
  if (!topic) {
    return (
      <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
        Topic not found.
      </p>
    );
  }

  const idx = topics.indexOf(topic);
  const articles = Array.from(
    { length: 3 },
    (_, k) => exploreData[(idx * 3 + k) % exploreData.length],
  );

  return (
    <>
      <button
        className="inline-flex items-center gap-1.5 mt-[26px] px-3 py-[7px] rounded-[9px] border border-border bg-surface text-ink-2 text-[12.5px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
        onClick={() => navigate('/topics')}
      >
        <ChevronLeftIcon width="14" height="14" /> Back to topics
      </button>
      <div className="flex items-start justify-between gap-5 pt-6 pb-6 flex-wrap">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0"
            style={{ background: topic.c + '22' }}
          >
            <ZapIcon width="22" height="22" stroke={topic.c} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-[28px] font-semibold tracking-[-.01em] leading-tight">
                {topic.t}
              </h1>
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
            <p className="text-ink-3 text-[13.5px] mt-1">{topic.d}</p>
            <div className="flex gap-4 mt-2 text-[11.5px] text-ink-3 font-mono">
              <span>{topic.n}</span>
              <span>{topic.f} followers</span>
            </div>
          </div>
        </div>
        <Button
          className={
            following
              ? 'bg-transparent! text-ink-3! border border-border font-medium! text-[12.5px]!'
              : 'bg-surface! text-blue-700! border border-blue-600/50 text-[12.5px]! hover:border-blue-600 hover:bg-blue-50'
          }
          onClick={() => setFollowing((f) => !f)}
        >
          {following ? 'Following' : 'Follow'}
        </Button>
      </div>

      <div className="mt-5 mb-3">
        <h2 className="text-[15px] font-semibold">Articles in this topic</h2>
      </div>
      <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
        {articles.map((a) => (
          <button
            key={a.id}
            className="flex items-center gap-4 py-4 px-2 text-left transition-colors duration-150 hover:bg-border-soft/40"
            onClick={() => onOpenPost?.(a.id)}
          >
            <div
              className="w-[3px] h-9 rounded-full shrink-0"
              style={{ background: topic.c }}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-[14px] font-semibold leading-snug">{a.title}</h3>
              <div className="flex gap-3.5 mt-1.5 text-[11.5px] text-ink-3 font-mono">
                <span>{a.cat}</span>
                <span>{a.author}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[12.5px] font-semibold">{a.views}</div>
              <div className="text-[11px] text-ink-3 font-mono">{a.time}</div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
