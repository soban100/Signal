import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Button from '../ui/Button';
import { registerOverlay } from '../../overlays';

const PUBLISH_KEY = 'signal-published';

export default function PublishDrawer({ open, title, json, html, words, type = 'blog', onClose, onPublish }) {
  const [tab, setTab] = useState('form');
  const [published, setPublished] = useState(false);

  useEffect(() => {
    if (!open) return;
    return registerOverlay(onClose);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-60 flex justify-end bg-[rgba(9,11,18,.55)] animate-[fadeIn_.18s_ease]" onClick={onClose}>
      <aside className="w-[min(440px,92vw)] h-full bg-surface border-l border-border p-5 overflow-y-auto flex flex-col animate-[slideIn_.22s_ease]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4 shrink-0">
          <h3>Publish blog</h3>
          <button className="p-1.5 rounded-s text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={onClose} aria-label="Close">
            <X size="17" />
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft mb-4 shrink-0">
          {['form', 'json', 'html'].map((t) => (
            <button
              key={t}
              className={`flex-1 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150${tab === t ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'form' ? 'Details' : t.toUpperCase()}
            </button>
          ))}
        </div>

        {published ? (
          <div className="flex flex-col items-center gap-3 text-center mt-10">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-success-bg text-success text-xl font-semibold">✓</span>
            <p>Published! (mock — handy for the demo)</p>
            <Button onClick={onClose}>Close</Button>
          </div>
        ) : tab === 'form' ? (
          <div className="flex flex-col gap-3 [&_label]:text-[13px] [&_label]:font-medium [&_label]:text-ink-2">
            <label>Title</label>
            <input className="w-full px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600" value={title || 'Untitled'} readOnly />
            <label>Body (HTML)</label>
            <textarea className="w-full min-h-[140px] px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 resize-y font-mono" readOnly value={html.slice(0, 2000)} />
            <div className="flex items-center gap-3 text-[12px] text-ink-3 mb-1">
              <span>{words} words</span>
              <span>{json ? JSON.stringify(json).length : 0} bytes JSON</span>
            </div>
            <Button
              variant="grad"
              disabled={!title.trim() || !html.trim()}
              onClick={() => {
                localStorage.setItem(
                  PUBLISH_KEY,
                  JSON.stringify({
                    type,
                    title,
                    posts: [{ id: 'post-1', title, json, html }],
                    at: Date.now(),
                  })
                );
                onPublish?.();
                setPublished(true);
              }}
            >
              Confirm publish
            </Button>
          </div>
        ) : tab === 'json' ? (
          <pre className="flex-1 overflow-auto bg-surface-2 border border-border rounded-s p-4 text-[12px] font-mono text-ink-2 leading-relaxed whitespace-pre-wrap">{JSON.stringify(json, null, 2)}</pre>
        ) : (
          <pre className="flex-1 overflow-auto bg-surface-2 border border-border rounded-s p-4 text-[12px] font-mono text-ink-2 leading-relaxed whitespace-pre-wrap">{html || '— no content —'}</pre>
        )}
      </aside>
    </div>
  );
}