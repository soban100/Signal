import { useMemo, useState } from 'react';
import { ArrowUp, Check, Lock } from 'lucide-react';
import { potd, potdAnswers } from '../data';
import { Button, PageHeader, Tag } from '../components';
import { Avatar } from '../components';

const adminHome = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-home'));
  } catch {
    return null;
  }
};

function AnswerCard({ answer, voted, onVote }) {
  return (
    <article className="bg-surface border border-border rounded-m p-6 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <Avatar name={answer.author} size={36} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13.5px] font-semibold">{answer.author}</span>
            {answer.best && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan text-white text-[10.5px] font-bold">
                <Check width="10" height="10" /> BEST ANSWER
              </span>
            )}
          </div>
          <span className="block text-[11.5px] font-mono text-ink-3 mt-0.5">
            {answer.role} · {answer.time}
          </span>
        </div>
        <button
          className={`shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-s border transition-all ease-out duration-150 active:scale-95 active:duration-75${
            voted
              ? ' bg-blue-50 border-blue-600 text-blue-700'
              : ' bg-surface-2 border-border text-ink-3 hover:border-ink-3 hover:text-ink'
          }`}
          onClick={onVote}
          aria-label="Upvote"
        >
          <ArrowUp width="15" height="15" />
          <span className="font-mono text-[12px] font-semibold">{answer.votes}</span>
        </button>
      </div>
      <div className="whitespace-pre-line text-[14px] leading-[1.8]" style={{ color: 'var(--ink-2)' }}>
        {answer.body}
      </div>
    </article>
  );
}

export default function PotdPage() {
  const home = adminHome() || {};
  const potdOverride = home.potd || {};
  const title = potdOverride.title || potd.title;
  const description = potdOverride.description || potd.description;
  const eyebrow = potdOverride.eyebrow || potd.eyebrow;
  const tags = potdOverride.tags ? potdOverride.tags.split(',').map((t) => t.trim()) : potd.tags;
  const cta = potdOverride.cta || potd.cta;

  const [submitted, setSubmitted] = useState(false);
  const [draft, setDraft] = useState('');
  const [myAnswer, setMyAnswer] = useState(null);
  const [voted, setVoted] = useState(() => new Set());

  const answers = useMemo(() => [...potdAnswers].sort((a, b) => b.votes - a.votes), []);

  const submit = () => {
    if (!draft.trim() || submitted) return;
    setMyAnswer({
      id: 'me-' + Date.now(),
      author: 'You',
      role: 'Just submitted',
      time: 'just now',
      votes: 0,
      best: false,
      body: draft.trim(),
    });
    setSubmitted(true);
  };

  const toggleVote = (id) =>
    setVoted((v) => {
      const next = new Set(v);
      if (next.has(id)) {
        next.delete(id);
        setVoted((v2) => v2); 
        return next;
      }
      next.add(id);
      return next;
    });

  return (
    <>
      <PageHeader title="Problem of the Day" desc={eyebrow} />

      <div className="bg-surface border border-border rounded-m p-7 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <h2 className="font-display text-[24px] font-bold tracking-[-.01em] leading-tight">{title}</h2>
        <p className="text-[14.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 mt-6 items-start">
        <div className="flex flex-col gap-5">
          <section className="bg-surface border border-border rounded-m p-6">
            <h3 className="text-[15px] font-semibold mb-3">
              {submitted ? 'Your answer' : 'Answer the problem'}
            </h3>
            {submitted && myAnswer ? (
              <AnswerCard answer={myAnswer} voted={voted.has(myAnswer.id)} onVote={() => toggleVote(myAnswer.id)} />
            ) : (
              <>
                <textarea
                  className="w-full min-h-[160px] resize-y rounded-s border border-border bg-surface-2 p-4 font-body text-[14px] leading-[1.7] outline-none transition-colors duration-150 focus:border-blue-600"
                  placeholder="Walk through the diagnosis step by step. References and concrete fixes get upvotes."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <div className="flex items-center gap-3 mt-4">
                  <Button variant="grad" onClick={submit}>
                    Submit answer
                  </Button>
                  {!draft.trim() && (
                    <span className="text-[12px] font-mono text-ink-3">Write something first</span>
                  )}
                </div>
              </>
            )}
          </section>

          {!submitted ? (
            <section className="relative rounded-m border border-border overflow-hidden">
              <div className="flex flex-col gap-4 p-6 blur-[6px] select-none pointer-events-none opacity-60" aria-hidden>
                {answers.slice(0, 2).map((a) => (
                  <div key={a.id} className="bg-surface border border-border rounded-m p-5">
                    <div className="h-3 w-40 rounded bg-border-soft mb-3" />
                    <div className="h-2 w-full rounded bg-border-soft mb-1.5" />
                    <div className="h-2 w-3/4 rounded bg-border-soft" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bg/60 backdrop-blur-[3px]">
                <span className="w-9 h-9 rounded-[10px] bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Lock width="16" height="16" />
                </span>
                <p className="text-[13.5px] font-semibold">Submit your answer to unlock the community's solutions</p>
                <p className="text-[12px] font-mono text-ink-3">The most voted answer sits at the top</p>
              </div>
            </section>
          ) : (
            <section className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">Community answers</h3>
                <span className="font-mono text-[11.5px] text-ink-3">{answers.length} answers</span>
              </div>
              {answers.map((a) => (
                <AnswerCard key={a.id} answer={a} voted={voted.has(a.id)} onVote={() => toggleVote(a.id)} />
              ))}
            </section>
          )}
        </div>

        <aside className="bg-surface border border-border rounded-m p-5 flex flex-col gap-3 lg:sticky lg:top-24">
          <h4 className="font-mono text-[11px] tracking-[.08em] uppercase text-ink-3 font-semibold">How answers work</h4>
          <ul className="flex flex-col gap-2.5 text-[12.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
            <li className="flex gap-2">
              <span className="text-blue-700 font-bold shrink-0">1.</span> The community is unlocked only after you submit — answering first keeps the discussion honest.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-700 font-bold shrink-0">2.</span> Answers are ranked by votes, so the strongest diagnosis rises to the top.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-700 font-bold shrink-0">3.</span> The best answer each day is pinned with the BEST ANSWER badge.
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
