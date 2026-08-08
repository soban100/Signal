import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { collections } from '../../data';
import { read, readPublished, SaveBar, Section, write } from './adminUtils.jsx';

export default function ArticlesAdmin() {
  const [hiddenCols, setHiddenCols] = useState(() => read('hidden-collections', []));
  const [published, setPublished] = useState(() => readPublished());

  const toggleCol = (id) =>
    setHiddenCols((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));

  const articlePublished = published && published.type === 'article' ? published : null;
  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Article Management</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Manage article collections and user-published articles.
        </p>
      </div>

      <Section title={`Collections (${collections.length})`} desc="Toggle visibility on the user panel">
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {collections.map((c) => {
            const isHidden = hiddenCols.includes(c.id);
            return (
              <div key={c.id} className="flex items-center gap-3 py-3">
                <span
                  className="w-8 h-8 rounded-s flex items-center justify-center shrink-0"
                  style={{ background: c.c + '22' }}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.c }} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold truncate">{c.t}</div>
                  <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">
                    {c.n} · {c.f} · {c.articles.length} featured posts
                  </div>
                </div>
                <button
                  className={`px-3 py-1.5 rounded-s text-[12px] font-semibold transition-colors duration-150${isHidden ? ' bg-danger-bg text-danger' : ' bg-success-bg text-success'}`}
                  onClick={() => toggleCol(c.id)}
                >
                  {isHidden ? 'Hidden' : 'Visible'}
                </button>
              </div>
            );
          })}
        </div>
        <SaveBar onSave={() => write('hidden-collections', hiddenCols)} />
      </Section>

      <Section title="User published articles" desc="Articles published from the Write flow">
        {articlePublished ? (
          <div className="flex items-center gap-3 py-3 border-b border-border-soft">
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-semibold truncate">{articlePublished.title}</div>
              <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">
                Published {new Date(articlePublished.at).toLocaleString()} · {articlePublished.posts?.length ?? 0} posts
              </div>
            </div>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-s bg-danger-bg text-danger text-[12px] font-semibold transition-colors duration-150 hover:bg-danger hover:text-white"
              onClick={() => {
                localStorage.removeItem('signal-published');
                setPublished(null);
              }}
            >
              <Trash2 size="13" /> Unpublish
            </button>
          </div>
        ) : (
          <p className="text-[13px] text-ink-3 py-3">No user-published articles yet.</p>
        )}
      </Section>
    </>
  );
}
