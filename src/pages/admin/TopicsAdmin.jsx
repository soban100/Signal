import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { topics as seedTopics } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils.jsx';

export default function TopicsAdmin() {
  const [list, setList] = useState(() => read('topics', seedTopics));

  const patch = (i, field, value) => setList((l) => l.map((x, k) => (k === i ? { ...x, [field]: value } : x)));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Topic Management</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Hide, feature or remove topics shown on /topics. Names are set by publishers and can't be edited here.
        </p>
      </div>

      <Section title={`Topics (${list.length})`}>
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {list.map((tp, i) => (
            <div key={tp.id + i} className="flex items-center gap-3 py-3">
              <input
                type="color"
                value={tp.c}
                className="w-9 h-9 rounded-s border border-border bg-surface-2 cursor-pointer shrink-0"
                onChange={(e) => patch(i, 'c', e.target.value)}
                aria-label="Color"
              />
              <b className="w-[200px] shrink-0 text-[13px] text-ink leading-snug">{tp.t}</b>
              <input
                className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-s border border-border bg-surface-2 text-[12.5px] text-ink-2 outline-none focus:border-blue-600"
                value={tp.d}
                onChange={(e) => patch(i, 'd', e.target.value)}
              />
              <input
                className="w-[110px] px-2.5 py-1.5 rounded-s border border-border bg-surface-2 text-[12px] font-mono text-ink-3 outline-none focus:border-blue-600"
                value={tp.n}
                onChange={(e) => patch(i, 'n', e.target.value)}
              />
              <input
                className="w-[110px] px-2.5 py-1.5 rounded-s border border-border bg-surface-2 text-[12px] font-mono text-ink-3 outline-none focus:border-blue-600"
                value={tp.f}
                onChange={(e) => patch(i, 'f', e.target.value)}
              />
              <button
                className={`px-2.5 py-1.5 rounded-s text-[11.5px] font-semibold whitespace-nowrap transition-colors duration-150${tp.isNew ? ' bg-blue-600 text-white' : ' bg-border-soft text-ink-3'}`}
                onClick={() => patch(i, 'isNew', !tp.isNew)}
              >
                NEW
              </button>
              <button
                className={`px-2.5 py-1.5 rounded-s text-[11.5px] font-semibold whitespace-nowrap transition-colors duration-150${tp.famous ? ' bg-amber-400 text-amber-950' : ' bg-border-soft text-ink-3'}`}
                onClick={() => patch(i, 'famous', !tp.famous)}
              >
                FAMOUS
              </button>
              <button
                className="p-2 rounded-s text-ink-3 transition-colors duration-150 hover:bg-danger-bg hover:text-danger shrink-0"
                aria-label="Delete topic"
                onClick={() => setList((l) => l.filter((_, k) => k !== i))}
              >
                <Trash2 size="15" />
              </button>
            </div>
          ))}
        </div>
        <SaveBar onSave={() => write('topics', list)} />
      </Section>
    </>
  );
}
