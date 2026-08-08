import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Layers, Pencil, Plus, Trash2, X } from 'lucide-react';
import EditorTopbar from './EditorTopbar';
import RichTextEditor from './rich/RichTextEditor';
import TitleInput, { CoverUpload } from './ui/TitleInput';
import useAutoSave from './hooks/useAutoSave';
import { useImageUpload } from './hooks/useImageUpload';
import Button from '../ui/Button';
import { registerOverlay } from '../../overlays';
import { readSetting } from '../../userSettings';

const ARTICLE_KEY = 'signal-article-draft';
const countWords = (s) => (s?.trim() ? s.trim().split(/\s+/).length : 0);
const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const newPost = () => ({ id: `p${Date.now()}`, title: '', cover: '', json: null, html: '', text: '' });

const loadArticle = () => {
  try {
    const raw = localStorage.getItem(ARTICLE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore corrupt draft */
  }
  return { title: '', description: '', posts: [newPost()] };
};

export default function ArticleBuilder({ onBack, seed, onConvertToBlog }) {
  const [article, setArticle] = useState(loadArticle);
  const [editingId, setEditingId] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [published, setPublished] = useState(false);
  const { upload } = useImageUpload();

  useEffect(() => {
    if (!drawer) return;
    return registerOverlay(() => setDrawer(false));
  }, [drawer]);

  // seed = a blog draft being upgraded into an article (merged into the first post).
  useEffect(() => {
    if (!seed) return;
    setArticle((a) => {
      const first = a.posts[0];
      const fresh = !first.json && !first.html && !first.title;
      if (a.posts.length !== 1 || !fresh) return a;
      return {
        ...a,
        title: a.title || seed.title || '',
        posts: [
          {
            id: first.id,
            title: seed.title || '',
            cover: seed.cover || '',
            json: seed.json || null,
            html: seed.html || '',
            text: seed.text || '',
          },
        ],
      };
    });
  }, [seed]);

  const draft = useMemo(
    () => ({
      title: article.title,
      description: article.description,
      posts: article.posts.map((p) => ({
        id: p.id,
        title: p.title,
        cover: p.cover,
        json: p.json,
        html: p.html,
      })),
    }),
    [article]
  );
  const onSave = useCallback(() => {}, []);
  const autoSaveOn = readSetting('autosave', true);
  const autoSaveDelay = parseFloat(readSetting('autosave-interval', '1.5')) * 1000 || 1500;
  const showWordCount = readSetting('show-word-count', true);
  const { status } = useAutoSave(draft, onSave, ARTICLE_KEY, {
    enabled: autoSaveOn,
    delay: autoSaveDelay,
  });

  const words = draft.posts.reduce((n, p) => n + countWords(p.title) + countWords(stripHtml(p.html)), 0);
  const chars = draft.posts.reduce((n, p) => n + p.title.length + stripHtml(p.html).length, 0);

  const setPost = (id, patch) =>
    setArticle((a) => ({ ...a, posts: a.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));
  const addPost = () => setArticle((a) => ({ ...a, posts: [...a.posts, newPost()] }));
  const removePost = (id) => setArticle((a) => ({ ...a, posts: a.posts.filter((p) => p.id !== id) }));

  const editing = article.posts.find((p) => p.id === editingId);
  const editingIndex = editing ? article.posts.indexOf(editing) : -1;

  const publish = () => {
    localStorage.setItem(
      'signal-published',
      JSON.stringify({ type: 'article', title: article.title, posts: draft.posts, at: Date.now() })
    );
    setPublished(true);
  };

  /* ---------- post editor ---------- */
  if (editing) {
    return (
      <div className="max-w-[820px] mx-auto p-6">
        <EditorTopbar
          status={status}
          words={words}
          showCount={showWordCount}
          chars={chars}
          onBack={() => setEditingId(null)}
          onPublish={() => setEditingId(null)}
          publishLabel="Done"
        />
        <div className="relative mt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[.08em] text-ink-3">
              <Layers size="12" /> POST {editingIndex + 1} OF {article.posts.length}
            </span>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={() => setEditingId(null)}>
              <X size="14" /> All posts
            </button>
          </div>
          <CoverUpload value={editing.cover} onChange={(v) => setPost(editing.id, { cover: v })} />
          <TitleInput value={editing.title} onChange={(t) => setPost(editing.id, { title: t })} />
          <RichTextEditor
            key={editing.id}
            initialDoc={editing.json || editing.html || ''}
            placeholder={`Write post ${editingIndex + 1} — press '/' for commands…`}
            onDocChange={(d) => setPost(editing.id, { json: d.json, html: d.html, text: d.text })}
            onUploadImage={(f) => upload(f)}
          />
        </div>
      </div>
    );
  }

  /* ---------- article list ---------- */
  return (
    <div className="max-w-[820px] mx-auto p-6">
      <EditorTopbar
        status={status}
        words={words}
        showCount={showWordCount}
        chars={chars}
        onBack={onBack}
        onPublish={() => setDrawer(true)}
        secondary={
          article.posts.length === 1 && onConvertToBlog ? 'Convert to blog post' : undefined
        }
        onSecondary={
          article.posts.length === 1 && onConvertToBlog
            ? () => onConvertToBlog(article.posts[0])
            : undefined
        }
      />

      <div className="relative mt-4">
        <div className="bg-surface border border-border rounded-l p-5 mb-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[.08em] text-ink-3">ARTICLE</span>
          <input
            className="w-full border-none bg-transparent outline-none text-xl font-semibold text-ink placeholder:text-ink-3 mt-2"
            placeholder="Article title — what is this collection about?"
            value={article.title}
            onChange={(e) => setArticle({ ...article, title: e.target.value })}
          />
          <textarea
            className="w-full min-h-[44px] resize-y border-none bg-transparent outline-none text-sm text-ink-2 leading-relaxed placeholder:text-ink-3 mt-2"
            rows={2}
            placeholder="Short description of the article — shown on its cover page."
            value={article.description}
            onChange={(e) => setArticle({ ...article, description: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-0.5 mb-3 [&_b]:text-sm [&_span]:text-[13px] [&_span]:text-ink-3">
          <b>Posts</b>
          <span>Related posts in this article — start with one, add more anytime.</span>
          {article.posts.length === 1 && (
            <span className="text-[12.5px] text-blue-700!">A single-post article can be collapsed into a blog post anytime.</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {article.posts.map((p, i) => (
            <div className="flex items-center gap-3 bg-surface border border-border rounded-s px-4 py-3" key={p.id}>
              <span className="font-mono text-[12px] text-ink-3 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-0.5 flex-1 min-w-0 [&_b]:text-sm [&_b]:truncate [&_span]:text-[12px] [&_span]:text-ink-3">
                <b>{p.title || 'Untitled post'}</b>
                <span>
                  {countWords(p.title) + countWords(stripHtml(p.html))} words
                  {p.json || p.html ? '' : ' · empty'}
                </span>
              </div>
              <button className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-s text-[12.5px] text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={() => setEditingId(p.id)}>
                <Pencil size="13" /> Edit
              </button>
              <button
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-s text-[12.5px] text-danger transition-colors duration-150 hover:bg-danger-bg"
                aria-label="Delete post"
                onClick={() => removePost(p.id)}
              >
                <Trash2 size="13" />
              </button>
            </div>
          ))}
          <button className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-s border border-dashed border-border text-[13px] text-ink-2 transition-colors duration-150 hover:border-blue-600 hover:text-blue-600" onClick={addPost}>
            <Plus size="16" /> Add post
          </button>
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-60 flex justify-end bg-[rgba(9,11,18,.55)] animate-[fadeIn_.18s_ease]" onClick={() => setDrawer(false)}>
          <aside className="w-[min(440px,92vw)] h-full bg-surface border-l border-border p-5 overflow-y-auto flex flex-col animate-[slideIn_.22s_ease]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h3>Publish article</h3>
              <button className="p-1.5 rounded-s text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={() => setDrawer(false)} aria-label="Close">
                <X size="17" />
              </button>
            </div>
            {published ? (
              <div className="flex flex-col items-center gap-3 text-center mt-10">
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-success-bg text-success">
                  <Check size="24" />
                </span>
                <p>Article published! (mock — handy for the demo)</p>
                <Button onClick={() => setDrawer(false)}>Close</Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 [&_label]:text-[13px] [&_label]:font-medium [&_label]:text-ink-2">
                <label>Article title</label>
                <input className="w-full px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600" readOnly value={article.title || 'Untitled'} />
                <label>Posts in this article</label>
                <div className="flex flex-col gap-2">
                  {article.posts.map((p, i) => (
                    <div key={p.id} className="flex items-center gap-3 px-3 py-2 rounded-s bg-surface-2 border border-border text-[13px]">
                      <span className="font-mono text-[12px] text-ink-3 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span>{p.title || 'Untitled post'}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-[12px] text-ink-3 mb-1">
                  <span>{article.posts.length} posts</span>
                  <span>{words} words</span>
                </div>
                <Button
                  variant="grad"
                  disabled={
                    !article.title.trim() ||
                    article.posts.every((p) => !p.title.trim() && !stripHtml(p.html))
                  }
                  onClick={publish}
                >
                  Confirm publish
                </Button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}