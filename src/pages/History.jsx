import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { grads, ph } from '../data';
import { Button, ContinueCard, PageHeader } from '../components';
import { clearHistory, getHistory, timeAgo } from '../utils/history';

export default function History() {
  const navigate = useNavigate();
  const [items, setItems] = useState(getHistory);

  const open = (entry) => {
    if (entry.type === 'article') navigate('/article');
    else navigate(`/blog/${encodeURIComponent(entry.id)}`);
  };

  return (
    <>
      <PageHeader
        title="History"
        desc="Articles and blogs you recently viewed"
        action={
          items.length > 0 ? (
            <Button
              onClick={() => {
                clearHistory();
                setItems([]);
              }}
            >
              Clear history
            </Button>
          ) : undefined
        }
      />
      <div className="flex items-end justify-between gap-5 mb-[26px]">
        <h2 style={{ fontSize: 17 }} className="font-display text-[25px] font-semibold tracking-[-0.01em]">
          Recently viewed
        </h2>
      </div>
      {items.length === 0 ? (
        <p className="p-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
          Nothing here yet — open an article or blog and it will show up automatically.
        </p>
      ) : (
        <div>
          {items.map((h, i) => (
            <ContinueCard
              key={h.id + h.type}
              title={h.title}
              tag={h.type === 'article' ? 'Article' : 'Blog'}
              time={timeAgo(h.at)}
              gradient={ph(grads[i % grads.length][0], grads[i % grads.length][1])}
              onClick={() => open(h)}
            />
          ))}
        </div>
      )}
    </>
  );
}
