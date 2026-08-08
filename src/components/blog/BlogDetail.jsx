import { ph } from '../../data';
import { ChevronLeftIcon, ShareIcon } from '../ui/Icons';
import { IconButton } from '../ui/Button';
import Avatar from '../ui/Avatar';
import BlogBody from './BlogBody';
import FaqList from '../article/FaqList';
import CommentList from '../article/CommentList';
import ShareRow from '../article/ShareRow';

const countWords = (s) => (s?.trim() ? s.trim().split(/\s+/).length : 0);
const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const fmtTimestamp = (ts) =>
  new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const fmtMetaDate = (meta = '') => {
  const m = meta.match(/Updated\s+([A-Z][a-z]{2}\s+\d{1,2})/);
  return m ? m[1] : '';
};

/**
 * Reader for blog posts authored in the Write route.
 * Renders { title, cover, html } produced by the Tiptap editor,
 * with graceful fallbacks for the legacy block-based posts.
 */
export default function BlogDetail({ post, onBack }) {
  const words = post.words ?? countWords(stripHtml(post.html));
  const readTime = post.readTime ?? Math.max(1, Math.round(words / 200));
  const date = post.publishedAt ? fmtTimestamp(post.publishedAt) : fmtMetaDate(post.author?.meta);

  const author =
    post.author ??
    {
      name: 'Signal Editorial',
      initials: 'SN',
      meta: [date, `${readTime} min read`, `${words} words`].filter(Boolean).join(' · '),
    };
  const sub = [date, `${readTime} min read`, `${words} words`].filter(Boolean).join(' · ');

  return (
    <div>
      <header className="sticky top-0 z-30 flex h-[60px] items-center gap-[14px] border-b border-border-soft bg-surface">
        {onBack && (
          <button className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] text-ink-2 transition-colors hover:bg-border-soft hover:text-ink" onClick={onBack} aria-label="Back">
            <ChevronLeftIcon width="16" height="16" />
          </button>
        )}
        <span className="rounded-full border border-border bg-surface-2 px-[11px] py-1.5 font-mono text-[11px] font-semibold tracking-[.05em] text-ink-3">{post.category || 'BLOG POST'}</span>
        <span className="font-mono text-[11.5px] text-ink-3">{words} words</span>
        <div className="ml-auto flex gap-2">
          <IconButton label="Share post">
            <ShareIcon width="16" height="16" />
          </IconButton>
        </div>
      </header>

      <div className="relative mx-auto h-[220px] w-full overflow-hidden border-y border-border md:mt-[26px] md:h-[340px] md:max-w-[1080px] md:rounded-l md:border-x">
        {post.cover ? (
          <img src={post.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="ph" style={{ background: ph(post.hero?.[0], post.hero?.[1]) }} />
        )}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-linear-to-b from-transparent to-[rgba(9,11,18,.55)]" />
      </div>

      <article className="min-h-0 w-full px-5 pb-[70px] pt-[34px] md:mx-auto md:max-w-[720px] md:px-0 md:pb-[90px] md:pt-11">
        {post.category && <span className="font-mono text-[10.5px] font-semibold tracking-[.03em] text-blue-700">{post.category}</span>}
        <h1 className="mt-[14px] font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.12] tracking-[-.02em]">{post.title}</h1>

        <div className="mt-6 flex items-center gap-[13px] border-b border-border-soft pb-[26px]">
          <Avatar initials={author.initials} />
          <div>
            <div className="text-[13.5px] font-semibold">{author.name}</div>
            <div className="mt-0.5 text-[12px] text-ink-3">{author.meta ?? sub}</div>
          </div>
        </div>

        {post.html ? (
          <div className="tiptap mt-[34px] min-h-0" dangerouslySetInnerHTML={{ __html: post.html }} />
        ) : (
          <div className="mt-[34px] min-h-0">
            <BlogBody blocks={post.blocks} />
          </div>
        )}

        <ShareRow />

        {Array.isArray(post.faqs) && post.faqs.length > 0 && (
          <>
            <div className="my-11 h-px bg-border-soft" />
            <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>
              Frequently asked
            </span>
            <FaqList items={post.faqs} />
          </>
        )}

        {Array.isArray(post.comments) && post.comments.length > 0 && (
          <>
            <div className="my-11 h-px bg-border-soft" />
            <CommentList comments={post.comments} count={post.comments.length} />
          </>
        )}

        <footer className="mt-[26px] border-t border-border-soft pt-[34px] text-center">
          <span className="eyebrow">Written in Signal</span>
          <p className="mt-1.5 text-[12.5px] text-ink-3">Edited with the Signal block editor — cover, headings, code, images and more.</p>
        </footer>
      </article>
    </div>
  );
}