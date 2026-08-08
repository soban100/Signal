import { Link } from 'react-router-dom';
import { authors, blogPosts, collections, topics as seedTopics } from '../../data';
import { read, readPublished, Section, StatCard } from './adminUtils.jsx';

export default function Overview() {
  const published = readPublished();
  const topicList = read('topics', seedTopics);
  const hiddenPosts = read('hidden-posts', []);
  const userList = read('users', null);

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Overview</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          A separate panel for site settings and content — topics, posts, users and announcements.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Topics" value={topicList.length} sub="live on /topics" />
        <StatCard label="Blog posts" value={blogPosts.length} sub={`${hiddenPosts.length} hidden`} />
        <StatCard label="Articles" value={collections.length} sub="platform collections" />
        <StatCard label="Users" value={userList ? userList.length : authors.length + 1} sub="incl. admins" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <Section title="Latest publish">
          {published ? (
            <div className="flex items-center gap-3 py-2">
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold truncate">{published.title}</div>
                <div className="text-[11.5px] text-ink-3 font-mono mt-0.5">
                  {published.type === 'article' ? 'Article' : 'Blog post'} · {new Date(published.at).toLocaleString()}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-s bg-success-bg text-success text-[11px] font-semibold">LIVE</span>
            </div>
          ) : (
            <p className="text-[13px] text-ink-3 py-2">Nothing published by users yet.</p>
          )}
        </Section>
        <Section title="Quick actions">
          <div className="flex flex-col divide-y divide-border-soft">
            {[
              { to: '/admin/blogs', label: 'Review published blog posts' },
              { to: '/admin/articles', label: 'Manage article collections' },
              { to: '/admin/topics', label: 'Add or edit topics' },
              { to: '/admin/paths', label: 'Control learning paths' },
              { to: '/admin/community', label: 'Moderate community questions' },
              { to: '/admin/home', label: 'Edit home page content' },
              { to: '/admin/settings', label: 'Set a site announcement' },
            ].map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="flex items-center justify-between py-3 text-[13.5px] font-medium text-ink-2 hover:text-blue-700 transition-colors duration-150"
              >
                {q.label} <span aria-hidden>→</span>
              </Link>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
