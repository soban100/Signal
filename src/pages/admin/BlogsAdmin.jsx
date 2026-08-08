import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { blogPosts } from '../../data';
import { read, readPublished, SaveBar, Section, write } from './adminUtils.jsx';

export default function BlogsAdmin() {
  const [hidden, setHidden] = useState(() => read('hidden-posts', []));
  const [published, setPublished] = useState(() => readPublished());

  const toggleHidden = (id) =>
    setHidden((h) => (h.includes(id) ? h.filter((x) => x !== id) : [...h, id]));

  const blogPublished = published && published.type === 'blog' ? published : null;

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Blog Management</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Control which blog posts are visible on the user panel.
        </p>
      </div>

      <Section title={`Platform posts (${blogPosts.length})`} desc="Toggle visibility on the user site">
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {blogPosts.map((p) => {
            const isHidden = hidden.includes(p.id);
            return (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold truncate">{p.title}</div>
                  <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">{p.category}</div>
                </div>
                <button
                  className={`px-3 py-1.5 rounded-s text-[12px] font-semibold transition-colors duration-150${isHidden ? ' bg-danger-bg text-danger' : ' bg-success-bg text-success'}`}
                  onClick={() => toggleHidden(p.id)}
                >
                  {isHidden ? 'Hidden' : 'Visible'}
                </button>
              </div>
            );
          })}
        </div>
        <SaveBar onSave={() => write('hidden-posts', hidden)} />
      </Section>

      <Section title="User published posts" desc="Posts published from the Write flow">
        {blogPublished ? (
          <div className="flex items-center gap-3 py-3 border-b border-border-soft">
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-semibold truncate">{blogPublished.title}</div>
              <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">
                Published {new Date(blogPublished.at).toLocaleString()} · {blogPublished.posts?.length ?? 1} post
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
          <p className="text-[13px] text-ink-3 py-3">No user-published blog posts yet.</p>
        )}
      </Section>
    </>
  );
}
