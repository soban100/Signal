import { useState } from 'react';
import { UpArrowIcon } from './Icons';

export default function VoteButton({ count = 0, label = 'Vote' }) {
  const [voted, setVoted] = useState(false);
  return (
    <button
      className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full border border-border bg-surface text-ink-2 font-mono text-xs font-semibold shrink-0 transition-colors duration-150 hover:border-blue-600${voted ? ' bg-blue-50 border-blue-600 text-blue-700' : ''}`}
      aria-pressed={voted}
      onClick={() => setVoted((v) => !v)}
    >
      <UpArrowIcon width="13" height="13" />
      {count + (voted ? 1 : 0)}
      <span className="font-body text-[11px] font-semibold opacity-75">{label}</span>
    </button>
  );
}
