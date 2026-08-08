import { useState } from 'react';
import { commQ } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

export default function CommunityAdmin() {
  const [hidden, setHidden] = useState(() => read('hidden-questions', []));

  const toggle = (id) => setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));

  const shown = commQ.filter((q) => !hidden.includes(q.id));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Community</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Moderate questions shown on the community page.
        </p>
      </div>

      <Section title={`Questions (${shown.length} of ${commQ.length} visible)`} desc="Hidden questions disappear from the community list">
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {commQ.map((q) => {
            const isHidden = hidden.includes(q.id);
            return (
              <div key={q.id} className="flex items-center gap-3 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold truncate">{q.t}</div>
                  <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">
                    {q.tags.join(' · ')} · {q.v} votes · {q.r} replies
                  </div>
                </div>
                <button
                  className={`px-3 py-1.5 rounded-s text-[12px] font-semibold transition-colors duration-150${isHidden ? ' bg-danger-bg text-danger' : ' bg-success-bg text-success'}`}
                  onClick={() => toggle(q.id)}
                >
                  {isHidden ? 'Hidden' : 'Visible'}
                </button>
              </div>
            );
          })}
        </div>
        <SaveBar onSave={() => write('hidden-questions', hidden)} />
      </Section>
    </>
  );
}
