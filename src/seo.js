import {
  blogPosts,
  collections,
  commQ,
  hero,
  pathCollections,
  potd,
  topics,
} from './data.js';

export const SITE_URL = 'https://signal.dev';
export const SITE_NAME = 'Signal';

function upsert(tag, key, attrs, content) {
  const keyStr = Object.entries(key).map(([k, v]) => `${k}="${v}"`).join('][');
  const sel = tag + '[' + keyStr + ']';
  let el = document.head.querySelector(sel);
  if (!el) {
    el = document.createElement(tag);
    for (const [k, v] of Object.entries(key)) el.setAttribute(k, v);
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (content !== undefined) {
    if (el.tagName === 'META') el.setAttribute('content', content);
    else el.textContent = content;
  }
}

function applyJsonLd(blocks) {
  document.querySelectorAll('script[data-seo-jsonld]').forEach((s) => s.remove());
  for (const block of blocks) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.dataset.seoJsonld = 'true';
    s.textContent = JSON.stringify(block);
    document.head.appendChild(s);
  }
}

export function applyMeta({ title, description, path, type = 'website', noindex = false, jsonLd = [] }) {
  const url = SITE_URL + (path === '/' ? '/' : path);
  document.title = title;
  upsert('meta', { name: 'description' }, {}, description);
  upsert('link', { rel: 'canonical' }, { href: url });
  upsert('meta', { property: 'og:site_name' }, {}, SITE_NAME);
  upsert('meta', { property: 'og:title' }, {}, title);
  upsert('meta', { property: 'og:description' }, {}, description);
  upsert('meta', { property: 'og:type' }, {}, type);
  upsert('meta', { property: 'og:url' }, {}, url);
  upsert('meta', { property: 'og:image' }, {}, SITE_URL + '/og.png');
  upsert('meta', { name: 'twitter:card' }, {}, 'summary_large_image');
  upsert('meta', { name: 'twitter:title' }, {}, title);
  upsert('meta', { name: 'twitter:description' }, {}, description);
  upsert('meta', { name: 'twitter:image' }, {}, SITE_URL + '/og.png');
  upsert('meta', { name: 'robots' }, {}, noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
  applyJsonLd(jsonLd);
}

function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: SITE_URL + '/search?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  };
}

function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: SITE_URL + '/og.png',
  };
}

function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: SITE_URL + path,
    })),
  };
}

const strip = (s) => (s || '').replace(/\s+/g, ' ').trim();

const exploreDesc =
  'Fresh, deeply technical articles on frontend, backend, databases and devops, selected by engineers who ship.';

export function resolveSeo(pathname, search) {
  const q = new URLSearchParams(search).get('q');

  if (pathname === '/') {
    return {
      title: 'Signal — Learn by building with real engineers',
      description: strip(hero.subtitle),
      path: '/',
      jsonLd: [siteJsonLd(), organizationJsonLd()],
    };
  }
  if (pathname === '/potd') {
    return {
      title: 'Problem of the Day — ' + strip(potd.title),
      description: strip(potd.description),
      path: '/potd',
      type: 'article',
      jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Problem of the Day', path: '/potd' }])],
    };
  }
  if (pathname.startsWith('/search')) {
    const t = q ? `Search: ${q} — Signal` : 'Search — Signal';
    return { title: t, description: 'Search articles, topics, learning paths and community discussions on Signal.', path: '/search', noindex: !q, jsonLd: [siteJsonLd()] };
  }
  if (pathname === '/explore') return { title: 'Explore articles — Signal', description: strip(exploreDesc), path: '/explore' };
  if (pathname === '/topics') return { title: 'Topics — Signal', description: 'Browse engineering topics: frontend, backend, databases, cloud, AI and more.', path: '/topics' };

  const topicMatch = pathname.match(/^\/topics\/([\w-]+)/);
  if (topicMatch) {
    const topic = topics.find((t) => t.id === topicMatch[1]);
    if (topic) {
      return {
        title: `${topic.t} — ${topic.n} on Signal`,
        description: strip(topic.d),
        path: '/topics/' + topic.id,
        jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Topics', path: '/topics' }, { name: topic.t, path: '/topics/' + topic.id }])],
      };
    }
  }

  if (pathname === '/article') return { title: 'The article — Signal', description: 'Read the full engineering deep dive.', path: '/article' };

  const colMatch = pathname.match(/^\/paths\/([\w-]+)/);
  if (colMatch) {
    const col = pathCollections.find((c) => c.id === colMatch[1]);
    if (col) {
      return {
        title: strip(col.title) + ' — Learning path on Signal',
        description: strip(col.description),
        path: '/paths/' + col.id,
        jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Learning paths', path: '/paths' }, { name: strip(col.title), path: '/paths/' + col.id }])],
      };
    }
  }
  if (pathname === '/paths') return { title: 'Learning paths — Signal', description: 'Guided, module-based learning paths written by engineers who ship daily.', path: '/paths' };

  const qMatch = pathname.match(/^\/community\/([\w-]+)/);
  if (qMatch) {
    const question = commQ.find((qq) => qq.id === qMatch[1]);
    if (question) {
      return {
        title: strip(question.t) + ' — Signal Community',
        description: strip(question.b),
        path: '/community/' + question.id,
        type: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'QAPage',
            mainEntity: {
              '@type': 'Question',
              name: strip(question.t),
              text: strip(question.b),
              answerCount: question.replies.length,
              upvoteCount: question.v,
              acceptedAnswer: question.replies.find((r, i) => i === question.best)
                ? {
                    '@type': 'Answer',
                    text: strip(question.replies[question.best]?.text || ''),
                    upvoteCount: question.replies[question.best]?.v || 0,
                  }
                : undefined,
              suggestedAnswer: question.replies.slice(0, 3).map((r) => ({
                '@type': 'Answer',
                text: strip(r.text),
                upvoteCount: r.v || 0,
              })),
            },
          },
        ],
      };
    }
  }
  if (pathname === '/community') return { title: 'Community — Signal', description: 'Ask and answer engineering questions with the Signal community.', path: '/community' };

  const blogMatch = pathname.match(/^\/blog\/([\w-]+)/);
  if (blogMatch) {
    const post = blogPosts.find((p) => p.id === blogMatch[1]);
    if (post) {
      return {
        title: strip(post.title) + ' — Signal',
        description: strip(post.category) + '. Read the full deep dive by ' + strip(post.author.name) + '.',
        path: '/blog/' + post.id,
        type: 'article',
      };
    }
  }

  const collMatch = pathname.match(/^\/collections\/([\w-]+)/);
  if (collMatch) {
    const col = collections.find((c) => c.id === collMatch[1]);
    if (col) {
      return {
        title: strip(col.t) + ' — Collection on Signal',
        description: strip(col.d),
        path: '/collections/' + col.id,
      };
    }
  }

  const policyMap = {
    '/privacy': { title: 'Privacy Policy — Signal', description: 'How Signal handles your data: what we collect, why, and the controls you have.' },
    '/terms': { title: 'Terms of Service — Signal', description: 'The rules of using Signal: acceptable use, content, and your account.' },
    '/security': { title: 'Security — Signal', description: 'How we keep Signal and your data safe, and how to report vulnerabilities.' },
  };
  if (policyMap[pathname]) return { ...policyMap[pathname], path: pathname };

  const infoMap = {
    '/guidelines': { title: 'Community Guidelines — Signal', description: 'The standards every Signal discussion is held to.' },
    '/analytics': { title: 'Analytics — Signal', description: 'How Signal measures learning outcomes, traffic and community health.' },
    '/about': { title: 'About — Signal', description: 'Why we built Signal: a knowledge platform for engineers who build.' },
    '/careers': { title: 'Careers at Signal — Signal', description: 'Open roles at Signal. Build the knowledge layer for engineering teams.' },
    '/press': { title: 'Press — Signal', description: 'Press kit, facts and media contacts for Signal.' },
    '/contact': { title: 'Contact — Signal', description: 'Reach the Signal team: support, partnerships and feedback.' },
  };
  if (infoMap[pathname]) return { ...infoMap[pathname], path: pathname };

  const staticMap = {
    '/dashboard': { title: 'Dashboard — Signal', description: 'Your learning progress, streaks and activity at a glance.' },
    '/bookmarks': { title: 'Bookmarks — Signal', description: 'Every article you saved to read later.' },
    '/profile': { title: 'Profile — Signal', description: 'Your public profile, stats and activity on Signal.' },
    '/collections': { title: 'Collections — Signal', description: 'Curated collections of solutions and articles.' },
    '/history': { title: 'History — Signal', description: 'Everything you read on Signal, in one timeline.' },
    '/write': { title: 'Write — Signal', description: 'Publish an article to Signal.' },
    '/studio': { title: 'Writer Studio — Signal', description: 'Drafts, stats and publishing tools for Signal writers.' },
    '/settings': { title: 'Settings — Signal', description: 'Manage your account, theme and notification preferences.' },
  };
  if (staticMap[pathname]) return { ...staticMap[pathname], path: pathname };

  return { title: 'Page not found — Signal', description: 'The page you are looking for does not exist.', path: pathname, noindex: true };
}
