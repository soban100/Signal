import { useState } from 'react';
import { pathCollections } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

export default function PathsAdmin() {
  const [list, setList] = useState(() => read('paths', pathCollections));
  const [hidden, setHidden] = useState(() => read('hidden-paths', []));

  const patch = (i, field, value) => setList((l) => l.map((x, k) => (k === i ? { ...x, [field]: value } : x)));
  const toggleHidden = (id) => setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Learning Paths</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Control which learning paths appear. Titles are set by publishers and can't be edited here.
        </p>
      </div>

      <Section title={`Paths (${list.length})`} desc="Hidden paths are removed from the grid and direct URLs redirect">
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {list.map((p, i) => {
            const isHidden = hidden.includes(p.id);
            return (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <div className="flex-1 min-w-0">
                  <b className="block text-[13px] text-ink leading-snug">{p.title}</b>
                  <input
                    className="w-full mt-1.5 px-2.5 py-1.5 rounded-s border border-border bg-surface-2 text-[12.5px] text-ink-2 outline-none focus:border-blue-600"
                    value={p.description}
                    onChange={(e) => patch(i, 'description', e.target.value)}
                  />
                </div>
                <span className="text-[11.5px] text-ink-3 font-mono shrink-0">{p.modules.length} modules</span>
                <button
                  className={`px-3 py-1.5 rounded-s text-[12px] font-semibold transition-colors duration-150 shrink-0${isHidden ? ' bg-danger-bg text-danger' : ' bg-success-bg text-success'}`}
                  onClick={() => toggleHidden(p.id)}
                >
                  {isHidden ? 'Hidden' : 'Visible'}
                </button>
              </div>
            );
          })}
        </div>
        <SaveBar onSave={() => write('paths', list)} />
        <div className="mt-2">
          <SaveBar onSave={() => write('hidden-paths', hidden)} />
        </div>
      </Section>
    </>
  );
}
