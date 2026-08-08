import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ChevronDown,
  FileText,
  Layers,
  MessageSquare,
  Route,
  SearchIcon,
  User,
} from 'lucide-react';
import {
  authors,
  blogPosts,
  collections,
  commQ,
  exploreData,
  paths,
  topics,
  trending,
} from '../data';
import { PageHeader, Tag } from '../components';

const match = (term, ...fields) => {
  const t = term.trim().toLowerCase();
  if (!t) return false;
  const terms = t.split(/\s+/);
  const hay = fields.join(' ').toLowerCase();
  return terms.every((w) => hay.includes(w));
};

const rowCls =
  'flex items-center gap-3.5 w-full px-4 py-3 text-left transition-colors duration-150 hover:bg-border-soft/60 cursor-pointer';
const metaCls = 'ml-auto shrink-0 font-mono text-[11.5px] text-ink-3';

function ResultRow({ icon, title, meta, onClick, children }) {
  return (
    <div onClick={onClick} className={rowCls}>
      <span className="w-[30px] h-[30px] rounded-[9px] bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13.5px] font-medium text-ink truncate">{title}</span>
        {children}
      </span>
      {meta && <span className={metaCls}>{meta}</span>}
    </div>
  );
}

function ResultGroup({ label, count, children }) {
  if (!count) return null;
  const [open, setOpen] = useState(true);
  return (
    <section className="bg-surface border border-border rounded-m overflow-hidden">
      <button
        className="flex items-center gap-2.5 w-full px-4 py-2.5 border-b border-border-soft text-left cursor-pointer transition-colors duration-150 hover:bg-border-soft/50"
        onClick={() => setOpen(!open)}
      >
        <ChevronDown
          width="14"
          height="14"
          className={`text-ink-3 shrink-0 transition-transform duration-200${open ? '' : ' -rotate-90'}`}
        />
        <h2 className="font-mono text-[10.5px] tracking-[.08em] uppercase text-ink-3 font-semibold">{label}</h2>
        <span className="ml-auto font-mono text-[11px] text-ink-3">{count}</span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out${open ? ' grid-rows-[1fr]' : ' grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col divide-y divide-border-soft">{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function Search({ onOpenPost }) {
  const location = useLocation();
  const navigate = useNavigate();
  const q = new URLSearchParams(location.search).get('q') || '';

  const results = useMemo(() => {
    const topicHits = topics.filter((t) => match(q, t.t, t.d));
    const solutionHits = [...new Map([...trending, ...exploreData].map((s) => [s.id + s.title, s])).values()].filter(
      (s) => match(q, s.title, s.cat, s.author)
    );
    const pathHits = paths.filter((p) => match(q, p.t, p.d));
    const collectionHits = collections.filter((c) =>
      match(q, c.t, c.d, ...c.articles.map((a) => a.title))
    );
    const questionHits = commQ.filter((x) => match(q, x.t, x.b, ...(x.tags || [])));
    const blogHits = blogPosts.filter((p) => match(q, p.title, p.category, p.author?.name));
    const authorHits = authors.filter((a) => match(q, a.n, a.r));
    return { topicHits, solutionHits, pathHits, collectionHits, questionHits, blogHits, authorHits };
  }, [q]);

  const total = Object.values(results).reduce((n, arr) => n + arr.length, 0);

  return (
    <>
      <PageHeader
        title="Search"
        desc={
          q.trim()
            ? `${total} ${total === 1 ? 'result' : 'results'} for “${q.trim()}”`
            : 'Search across topics, solutions, paths, collections and community'
        }
        action={
          <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-[12px] font-mono text-ink-3">
            <SearchIcon width="13" height="13" /> {q.trim() || '—'}
          </span>
        }
      />

      {!q.trim() ? (
        <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
          Type in the search bar above to search the whole panel.
        </p>
      ) : total === 0 ? (
        <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
          No results for “{q.trim()}”.
        </p>
      ) : (
        <div className="flex flex-col gap-5 mt-[18px]">
          <ResultGroup label="Topics" count={results.topicHits.length}>
            {results.topicHits.map((t) => (
              <ResultRow
                key={t.id}
                icon={<Layers width="15" height="15" />}
                title={t.t}
                meta={t.n}
                onClick={() => navigate(`/topics/${t.id}`)}
              >
                <span className="block text-[12px] text-ink-3 truncate mt-0.5">{t.d}</span>
              </ResultRow>
            ))}
          </ResultGroup>

          <ResultGroup label="Solutions" count={results.solutionHits.length}>
            {results.solutionHits.slice(0, 12).map((s) => (
              <ResultRow
                key={s.id + s.title}
                icon={<FileText width="15" height="15" />}
                title={s.title}
                meta={s.views}
                onClick={() => onOpenPost?.(s.id)}
              >
                <span className="block text-[12px] text-ink-3 truncate mt-0.5">
                  {s.cat} · {s.author}
                </span>
              </ResultRow>
            ))}
          </ResultGroup>

          <ResultGroup label="Learning paths" count={results.pathHits.length}>
            {results.pathHits.map((p) => (
              <ResultRow
                key={p.t}
                icon={<Route width="15" height="15" />}
                title={p.t}
                meta={p.mods}
                onClick={() => navigate('/paths')}
              >
                <span className="block text-[12px] text-ink-3 truncate mt-0.5">{p.d}</span>
              </ResultRow>
            ))}
          </ResultGroup>

          <ResultGroup label="Collections" count={results.collectionHits.length}>
            {results.collectionHits.map((c) => (
              <ResultRow
                key={c.id}
                icon={<Bookmark width="15" height="15" />}
                title={c.t}
                meta={c.n}
                onClick={() => navigate(`/collections/${c.id}`)}
              >
                <span className="block text-[12px] text-ink-3 truncate mt-0.5">{c.d}</span>
              </ResultRow>
            ))}
          </ResultGroup>

          <ResultGroup label="Blog posts" count={results.blogHits.length}>
            {results.blogHits.slice(0, 8).map((p) => (
              <ResultRow
                key={p.id}
                icon={<FileText width="15" height="15" />}
                title={p.title}
                meta={p.author?.name}
                onClick={() => onOpenPost?.(p.id)}
              />
            ))}
          </ResultGroup>

          <ResultGroup label="Community" count={results.questionHits.length}>
            {results.questionHits.map((x) => (
              <ResultRow
                key={x.id}
                icon={<MessageSquare width="15" height="15" />}
                title={x.t}
                meta={`${x.r} replies`}
                onClick={() => navigate(`/community/${x.id}`)}
              >
                <span className="flex gap-1.5 mt-1">
                  {(x.tags || []).map((t) => (
                    <Tag key={t}>#{t}</Tag>
                  ))}
                </span>
              </ResultRow>
            ))}
          </ResultGroup>

          <ResultGroup label="Authors" count={results.authorHits.length}>
            {results.authorHits.map((a) => (
              <ResultRow key={a.c} icon={<User width="15" height="15" />} title={a.n} meta={a.r} />
            ))}
          </ResultGroup>
        </div>
      )}
    </>
  );
}
