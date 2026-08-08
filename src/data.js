/* ============ NAVIGATION ============ */

export const railSections = [
  {
    label: null,
    items: [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'explore', label: 'Explore', icon: 'explore' },
      { id: 'paths', label: 'Learning Paths', icon: 'paths' },
      { id: 'topics', label: 'Topics', icon: 'topics', page: 'topics' },
      { id: 'community', label: 'Community', icon: 'community' },
    ],
  },
  {
    label: 'Library',
    icon: 'library',
    items: [
      { id: 'bookmarks', label: 'Bookmarks', icon: 'bookmarks', page: 'bookmarks' },
      { id: 'collections', label: 'Collections', icon: 'collections', page: 'collections' },
      { id: 'history', label: 'History', icon: 'history', count: '12', page: 'history' },
    ],
  },
  {
    label: 'Create',
    icon: 'create',
    items: [
      { id: 'write', label: 'Write', icon: 'write', page: 'write' },
      { id: 'studio', label: 'Writer Studio', icon: 'studio', page: 'studio' },
    ],
  },
];

export const pageTabs = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'article', label: 'Article' },
  { id: 'paths', label: 'Learning Path' },
  { id: 'community', label: 'Community' },
  { id: 'dashboard', label: 'Dashboard' },
];

/* ============ HOME ============ */

export const topics = [
  { id: 'frontend', c: '#F59E0B', t: 'Frontend Engineering', d: 'Component architecture, performance, state', n: '842 articles', f: '12.4k', famous: true },
  { id: 'backend', c: '#F97316', t: 'Systems & Backend', d: 'APIs, databases, distributed systems', n: '1.1k articles', f: '18.9k', famous: true },
  { id: 'career', c: '#22B573', t: 'Career & Growth', d: 'Interviews, promotion, negotiation', n: '510 articles', f: '22.1k', famous: true },
  { id: 'ai-llm', c: '#E24B4B', t: 'AI & LLM Engineering', d: 'Prompt patterns, fine-tuning, evals, agents', n: '1.9k articles', f: '31.2k', famous: true },
  { id: 'databases', c: '#EC4899', t: 'Database Engineering', d: 'Postgres internals, indexing, replication', n: '387 articles', f: '6.3k', isNew: true },
  { id: 'cloud', c: '#C2410C', t: 'Cloud & DevOps', d: 'Infra as code, CI/CD, observability', n: '294 articles', f: '4.1k', isNew: true },
  { id: 'mobile', c: '#FF6B9D', t: 'Mobile Development', d: 'Swift, Kotlin, React Native, offline-first', n: '176 articles', f: '2.2k', isNew: true },
  { id: 'security', c: '#0FBF8F', t: 'Security & Privacy', d: 'Auth, threat modeling, OWASP basics', n: '143 articles', f: '1.9k', isNew: true },
];

export const topicsFilters = ['All', 'Newly added', 'Famous'];

export const trending = [
  { id: 'rsc', cat: 'FRONTEND', diff: 'med', title: 'React Server Components: what actually renders where', author: 'Ana Wells', views: '8.2k', time: '9 min', solved: 1 },
  { id: 'staff-offer', cat: 'CAREER', diff: 'easy', title: 'Negotiating your first staff engineer offer', author: 'Devon Cole', views: '6.4k', time: '6 min', solved: 1 },
  { id: 'pg-bloat', cat: 'DATABASES', diff: 'hard', title: 'Diagnosing Postgres index bloat before it pages you', author: 'Priya Nair', views: '11.1k', time: '13 min', solved: 1 },
];

export const paths = [
  { t: 'Become a React Developer', d: 'Fundamentals to production apps', mods: '8 modules', done: 3, tot: 8 },
  { t: 'System Design for Interviews', d: 'The 12 patterns that cover 90% of interviews', mods: '6 modules', done: 5, tot: 6 },
  { t: 'SQL to Data Engineer', d: 'From SELECT * to real pipelines', mods: '10 modules', done: 0, tot: 10 },
];

export const authors = [
  { n: 'Rhea Kapoor', r: 'Staff Eng', c: 'RK' },
  { n: 'Ana Wells', r: 'Frontend Lead', c: 'AW' },
  { n: 'Devon Cole', r: 'EM, Stripe', c: 'DC' },
  { n: 'Priya Nair', r: 'DB Architect', c: 'PN' },
  { n: 'Theo Nakamura', r: 'Infra Eng', c: 'TN' },
];

export const profile = {
  name: 'Maya Jensen',
  initials: 'MJ',
  handle: '@maya.j',
  role: 'Staff Engineer · Frontend',
  pro: true,
  location: 'Berlin, DE',
  joined: 'Joined March 2021',
  website: 'mayajensen.dev',
  bio: "I write about rendering, React and the systems underneath. Staff engineer by day, marathon runner by weekend. Currently rebuilding Signal's editor in the open.",
  tags: ['react', 'system-design', 'typescript', 'performance', 'career'],
  stats: [
    { l: 'Solutions', v: '48', d: '+4 this month' },
    { l: 'Followers', v: '12.4k', d: '+312 this month' },
    { l: 'Following', v: '312', d: '89 creators' },
    { l: 'Reputation', v: '8,920', d: 'Top 3%' },
  ],
};

export const profileActivity = [
  { icon: 'answer', text: 'Answered "Why does my useEffect fire twice in dev but not prod?"', time: '2h ago' },
  { icon: 'save', text: 'Saved a solution to System Design Fundamentals', time: '1d ago' },
  { icon: 'publish', text: 'Published "React Server Components: what actually renders where"', time: '3d ago' },
  { icon: 'follow', text: 'Started following Theo Nakamura', time: '5d ago' },
  { icon: 'collection', text: 'Created collection "DevOps Playbooks"', time: '1w ago' },
];

export const discussions = [
  { v: 214, t: 'Why does my useEffect fire twice in dev but not prod?', best: 1, repl: 23, tag: 'react', time: '2h ago' },
  { v: 98, t: 'Is it worth learning Rust in 2026 for backend work?', best: 0, repl: 41, tag: 'career', time: '5h ago' },
  { v: 156, t: 'Best way to version a public API without breaking clients', best: 1, repl: 17, tag: 'api-design', time: '1d ago' },
];

export const grads = [
  ['#F59E0B', '#F97316'],
  ['#F97316', '#EC4899'],
  ['#22B573', '#F59E0B'],
  ['#C2410C', '#E24B4B'],
  ['#EC4899', '#F59E0B'],
  ['#F97316', '#22B573'],
];

export const heroChips = [
  'React Server Components',
  'Pricing a SaaS product',
  'Postgres indexing',
  'Design systems at scale',
];

export const heroPlaceholders = [
  'What are you trying to solve today?',
  'Try "React Server Components"',
  'Try "pricing a SaaS product"',
  'Try "Postgres indexing"',
];

export const hero = {
  eyebrow: 'Trusted by 240,000 builders, writers & teams',
  title: ['Solve problems.', 'Learn faster.', 'Share what you know.'],
  subtitle:
    "Signal is where practitioners bring hard problems and leave with working answers — and where what you learn today becomes someone else's shortcut tomorrow.",
};

export const potd = {
  eyebrow: 'Today · Aug 02',
  title: "Your cache is stale under concurrent writes. Why — and what's the fix?",
  description:
    'A junior engineer on your team ships a read-through cache that works perfectly in staging, then serves stale prices in production the moment traffic doubles. Diagnose the race and propose a fix.',
  tags: ['SYSTEMS DESIGN', 'CACHING', '1,204 attempts'],
  cta: 'Attempt this problem →',
};

export const footerColumns = [
  { title: 'Platform', links: ['Explore', 'Learning Paths', 'Community', 'Topics'] },
  { title: 'Create', links: ['Write an article', 'Writer Studio', 'Guidelines', 'Analytics'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] },
];

/* ============ EXPLORE ============ */

export const filters = ['All', 'Frontend', 'Backend', 'Career', 'Databases', 'DevOps'];

export const exploreData = [
  ...trending,
  ...trending.map((x) => ({ ...x, title: x.title + ' — deep dive' })),
  ...trending.map((x) => ({ ...x, title: x.title + ' (updated)' })),
];

/* ============ BOOKMARKS ============ */

export const bookmarkFilters = ['All', 'Frontend', 'Backend', 'Career', 'Databases'];

/* ============ COLLECTIONS ============ */

export const collections = [
  {
    id: 'sys-design',
    c: '#F59E0B',
    t: 'System Design Fundamentals',
    d: '12 saved solutions on scaling, caching and consistency',
    n: '12 articles',
    f: '48 followers',
    articles: [
      { id: 'stale-cache', cat: 'SYSTEMS DESIGN · CACHING', diff: 'hard', title: 'Why your read-through cache serves stale data under load — and two fixes that actually hold', author: 'Rhea Kapoor', views: '12.4k', time: '11 min' },
      { id: 'pg-bloat', cat: 'DATABASES · POSTGRES', diff: 'hard', title: 'Diagnosing Postgres index bloat before it pages you', author: 'Priya Nair', views: '11.1k', time: '13 min' },
    ],
  },
  {
    id: 'react-perf',
    c: '#F97316',
    t: 'React Performance',
    d: 'Everything I save about renders, memo and profiling',
    n: '8 articles',
    f: '23 followers',
    articles: [
      { id: 'rsc', cat: 'FRONTEND · REACT', diff: 'med', title: 'React Server Components: what actually renders where', author: 'Ana Wells', views: '8.2k', time: '9 min' },
      { id: 'stale-cache', cat: 'SYSTEMS DESIGN · CACHING', diff: 'hard', title: 'Why your read-through cache serves stale data under load — and two fixes that actually hold', author: 'Rhea Kapoor', views: '12.4k', time: '11 min' },
    ],
  },
  {
    id: 'interview-prep',
    c: '#22B573',
    t: 'Interview Prep',
    d: 'Coding, system design and behavioral notes',
    n: '21 articles',
    f: '96 followers',
    articles: [
      { id: 'staff-offer', cat: 'CAREER · COMPENSATION', diff: 'easy', title: 'Negotiating your first staff engineer offer', author: 'Devon Cole', views: '6.4k', time: '6 min' },
      { id: 'rsc', cat: 'FRONTEND · REACT', diff: 'med', title: 'React Server Components: what actually renders where', author: 'Ana Wells', views: '8.2k', time: '9 min' },
    ],
  },
  {
    id: 'devops',
    c: '#C2410C',
    t: 'DevOps Playbooks',
    d: 'Deploys, incidents and the runbooks that save the night',
    n: '6 articles',
    f: '17 followers',
    articles: [
      { id: 'pg-bloat', cat: 'DATABASES · POSTGRES', diff: 'hard', title: 'Diagnosing Postgres index bloat before it pages you', author: 'Priya Nair', views: '11.1k', time: '13 min' },
      { id: 'staff-offer', cat: 'CAREER · COMPENSATION', diff: 'easy', title: 'Negotiating your first staff engineer offer', author: 'Devon Cole', views: '6.4k', time: '6 min' },
    ],
  },
];

/* ============ HISTORY ============ */

export const historyItems = [
  { title: trending[0].title, progress: 70 },
  { title: trending[1].title, progress: 45 },
  { title: trending[2].title, progress: 90 },
  { title: 'Postgres index bloat: a field guide', progress: 30 },
  { title: 'Pricing your first B2B SaaS product', progress: 12 },
];

/* ============ ARTICLE ============ */

export const article = {
  category: 'SYSTEMS DESIGN · CACHING',
  title:
    'Why your read-through cache serves stale data under load — and two fixes that actually hold',
  author: { name: 'Rhea Kapoor', initials: 'RK', meta: 'Staff Engineer · Updated Jul 29 · 11 min read' },
  comments: 34,
};

/* ============ BLOG POSTS ============ */

export const tocItems = [
  'The stale-cache problem',
  'Why the race happens',
  'Fix 1 — Lock on write',
  'Fix 2 — Versioned keys',
  'Which one to pick',
  'FAQ',
];

export const faqs = [
  {
    q: 'Does this apply to CDN-layer caching too?',
    a: 'The same race can occur, but CDNs typically only support TTL-based invalidation, so versioned cache keys in the origin URL are usually the practical fix.',
  },
  {
    q: "What if I can't add a locking layer?",
    a: 'Versioned keys give you most of the benefit without any new infrastructure — you only need a counter column.',
  },
  {
    q: "Is Redis's built-in locking enough?",
    a: 'Redlock works for single-region setups; for multi-region you\'ll want versioning instead, since cross-region locks add real latency.',
  },
];

export const comments = [
  {
    initials: 'TN',
    name: 'Theo Nakamura',
    time: '2 days ago',
    text: "We hit exactly this in production last quarter. Went with versioned keys since we're active-active across three regions — worked immediately.",
  },
  {
    initials: 'SL',
    name: 'Sana Liu',
    time: '4 days ago',
    text: 'Would love a follow-up on how this interacts with write-behind caches specifically.',
  },
];

export const articleCollection = [
  { n: '01', text: 'Designing idempotent APIs that survive retries' },
  { n: '02', text: 'Choosing a consistency model for multi-region writes' },
  { n: '03', text: 'When to reach for a message queue vs. a lock' },
];

export const popularThisWeek = [
  { n: '↑', text: 'Postgres index bloat: a field guide' },
  { n: '↑', text: 'Pricing your first B2B SaaS product' },
  { n: '↑', text: 'React Server Components, explained simply' },
];

/* ============ BLOG POSTS ============ */

/* ============ LEARNING PATH ============ */

export const path = {
  eyebrow: 'Learning path · 14,204 learners',
  title: 'Become a Production-Ready React Developer',
  description:
    'Eight modules, from component fundamentals to shipping a real app under real traffic. Written and reviewed by engineers who ship React daily.',
  stats: [
    { value: '8', label: 'Modules' },
    { value: '42h', label: 'Est. time' },
    { value: '3 / 8', label: 'Completed' },
  ],
  percent: 38,
};

export const modules = [
  { t: 'Component Fundamentals', d: 'Props, state, composition patterns that scale.', status: 'done', meta: '6 lessons · 4h' },
  { t: 'Hooks Deep Dive', d: 'useEffect, custom hooks, and the mental model that avoids bugs.', status: 'done', meta: '8 lessons · 6h' },
  { t: 'State Management at Scale', d: 'When to reach for context, and when not to.', status: 'done', meta: '5 lessons · 5h' },
  { t: 'Server Components & Streaming', d: 'What runs on the server, what hydrates on the client.', status: 'current', meta: '7 lessons · 6h' },
  { t: 'Performance & Profiling', d: 'Finding and fixing real render bottlenecks.', status: 'locked', meta: '6 lessons · 5h' },
  { t: 'Testing Strategy', d: 'Unit, integration, and where E2E actually pays off.', status: 'locked', meta: '5 lessons · 4h' },
  { t: 'Production Deployment', d: 'CI/CD, environments, and rollback plans.', status: 'locked', meta: '4 lessons · 3h' },
  { t: 'Capstone: Ship a Real App', d: 'Build and deploy a full app under review.', status: 'locked', meta: '1 project · 9h' },
];

export const pathCollections = [
  {
    id: 'react',
    eyebrow: 'Learning path · 14,204 learners',
    title: 'Become a Production-Ready React Developer',
    description:
      'Eight modules, from component fundamentals to shipping a real app under real traffic. Written and reviewed by engineers who ship React daily.',
    stats: [
      { value: '8', label: 'Modules' },
      { value: '42h', label: 'Est. time' },
      { value: '3 / 8', label: 'Completed' },
    ],
    percent: 38,
    modules: [
      { t: 'Component Fundamentals', d: 'Props, state, composition patterns that scale.', status: 'done', meta: '6 lessons · 4h', lessons: [
        { t: 'JSX and elements', m: '18 min', p: 'JSX is a thin syntax layer over React.createElement. The key is understanding that every element is a plain object, and what you write in a render is data, not HTML.' },
        { t: 'Props, state and the render cycle', m: '25 min', p: 'Renders are driven by two inputs: props from parents and state from within. Memorize the rule that a component re-renders only when either changes, and most performance problems solve themselves.' },
        { t: 'Composition over inheritance', m: '20 min', p: 'Instead of subclassing components, build by composition: pass elements as props, use children, and let each component own a small slice of the tree. It keeps interfaces stable and testing trivial.' },
      ] },
      { t: 'Hooks Deep Dive', d: 'useEffect, custom hooks, and the mental model that avoids bugs.', status: 'done', meta: '8 lessons · 6h', lessons: [
        { t: 'useState and derived state', m: '22 min', p: 'State is a snapshot, not a live binding. Derive everything you can from existing state during render; only store what cannot be computed. Fewer states means fewer invalid combinations.' },
        { t: 'useEffect dependencies', m: '30 min', p: 'Effects run after render and rerun when dependencies change. The mental model that fixes most bugs: the effect should read only the values it lists, and should not read values it does not list.' },
        { t: 'Writing custom hooks', m: '28 min', p: 'A custom hook is a function that composes built-in hooks and returns values. Name it with "use", keep it focused on one concern, and you get logic that is testable in isolation.' },
      ] },
      { t: 'State Management at Scale', d: 'When to reach for context, and when not to.', status: 'done', meta: '5 lessons · 5h', lessons: [
        { t: 'Prop drilling vs. context', m: '24 min', p: 'Prop drilling is explicit and easy to follow until depth makes it noisy. Context removes the plumbing but hides dependencies. Reach for context when a value is read at many depths, not for micro-state.' },
        { t: 'Reducer patterns', m: '26 min', p: 'A reducer is a pure function from state and action to new state. Centralize the transition logic, make actions plain objects, and you gain replayability and a single place where state can change.' },
        { t: 'When to add a library', m: '19 min', p: 'Before adding a state library, ask whether you have a real scale problem or a dislike of boilerplate. Most apps are fine with context plus well-shaped hooks.' },
      ] },
      { t: 'Server Components & Streaming', d: 'What runs on the server, what hydrates on the client.', status: 'current', meta: '7 lessons · 6h', lessons: [
        { t: 'Client vs. server mental model', m: '21 min', p: 'Server Components run once on the server and ship no JavaScript. Client Components run in the browser. The boundary is an explicit decision at every file, and that clarity is the point.' },
        { t: 'Streaming and Suspense', m: '32 min', p: 'Streaming lets the server send the shell immediately while slow data chunks arrive later. Suspense marks the boundaries of those waits so the user sees progress instead of a spinner cascade.' },
        { t: 'Data fetching boundaries', m: '27 min', p: 'Fetch as close to the data as possible: in Server Components for reads, in event handlers for mutations. The fewer round trips a page makes, the faster it feels.' },
      ] },
      { t: 'Performance & Profiling', d: 'Finding and fixing real render bottlenecks.', status: 'locked', meta: '6 lessons · 5h', lessons: [
        { t: 'Reading the flame graph', m: '23 min', p: 'A flame graph shows time per function call as stacked bars. Read the widest bars at the top of each stack — they are where time is actually spent, not where you suspect it is.' },
        { t: 'Memoization, done right', m: '25 min', p: 'React.memo, useMemo and useCallback are optimizations with a cost. Profile first, then memoize the few components that re-render with unchanged props for expensive subtrees.' },
        { t: 'Bundle-size budgets', m: '17 min', p: 'Track what your users download as a number with a ceiling, not a nice-to-have. Code splitting at routes and lazy loading off-screen components usually wins the biggest battles.' },
      ] },
      { t: 'Testing Strategy', d: 'Unit, integration, and where E2E actually pays off.', status: 'locked', meta: '5 lessons · 4h', lessons: [
        { t: 'Testing user behavior', m: '24 min', p: 'Test what the user does and sees, not what your components call internally. If a test must know your implementation, it will break on every refactor.' },
        { t: 'Mocking boundaries', m: '21 min', p: 'Mock at the edges of your system: network, time, and the platform. Everything inside should run for real, so tests verify behavior instead of mocks agreeing with each other.' },
        { t: 'E2E with Playwright', m: '29 min', p: 'Playwright drives a real browser against a real server. Write few, high-value journeys: the core purchase or reading flow, not every button permutation.' },
      ] },
      { t: 'Production Deployment', d: 'CI/CD, environments, and rollback plans.', status: 'locked', meta: '4 lessons · 3h', lessons: [
        { t: 'Build pipelines', m: '20 min', p: 'A pipeline is a series of gates: lint, typecheck, test, build, deploy. Keep each stage fast and deterministic, and make the pipeline the only way code reaches production.' },
        { t: 'Feature flags', m: '18 min', p: 'Flags decouple deploy from release. Ship code behind a flag, toggle it in an environment, and roll back by flipping a switch instead of reverting a commit.' },
        { t: 'Rollback playbooks', m: '16 min', p: 'A rollback plan is a document you write before you need it: what signal triggers it, who approves it, and the exact command. Practicing it quarterly makes incidents boring.' },
      ] },
      { t: 'Capstone: Ship a Real App', d: 'Build and deploy a full app under review.', status: 'locked', meta: '1 project · 9h', lessons: [
        { t: 'Project brief and milestones', m: '30 min', p: 'A capstone needs a written brief: the problem, the constraints, and the definition of done. Milestones turn an intimidating build into a series of shippable weeks.' },
        { t: 'Architecture review', m: '40 min', p: 'Before writing the first feature, walk the architecture with someone senior: data flow, failure modes, and the one risky assumption you are making. Fixing it on paper is cheap.' },
        { t: 'Final deploy and retro', m: '45 min', p: 'Deploy early and often, then spend the last stretch on polish. The retro should capture what to repeat, what to stop, and what surprised you — that is the real learning.' },
      ] },
    ],
  },
  {
    id: 'system-design',
    eyebrow: 'Learning path · 9,862 learners',
    title: 'System Design for Interviews',
    description:
      'The 12 patterns that cover 90% of interview questions, from caching to consensus.',
    stats: [
      { value: '6', label: 'Modules' },
      { value: '24h', label: 'Est. time' },
      { value: '5 / 6', label: 'Completed' },
    ],
    percent: 72,
    modules: [
      { t: 'Scaling Foundations', d: 'Load, latency, and the capacity math interviewers probe.', status: 'done', meta: '5 lessons · 3h', lessons: [
        { t: 'The four scale levers', m: '20 min', p: 'You can scale by doing work less often (caching), doing it elsewhere (offloading), doing less of it (pruning), or doing it later (async). Every design decision maps to one of these levers.' },
        { t: 'Latency budgets', m: '18 min', p: 'Give each layer of the request a budget before you start. A budget forces trade-offs into the open: 100ms for cache, 250ms for the app server, 150ms for storage.' },
        { t: 'Capacity estimation', m: '26 min', p: 'Estimate in orders of magnitude: requests per second, bytes per request, and peak multiplier. Round aggressively; interviewers care about the reasoning, not the arithmetic.' },
      ] },
      { t: 'Caching', d: 'Where caches live and how they go wrong.', status: 'done', meta: '4 lessons · 3h', lessons: [
        { t: 'Cache topologies', m: '22 min', p: 'Caches live at the client, the CDN, the app, and the data layer. The rule is to cache as close to the user as consistency allows, and to name what invalidates each layer.' },
        { t: 'Invalidation strategies', m: '25 min', p: 'TTL, write-through, and event-driven invalidation all work — until they race. Choose one primary strategy per key and treat hybrid invalidation as a design decision, not a default.' },
        { t: 'Stale-read races', m: '28 min', p: 'A refill that started before a write can finish after it. The two real fixes are a per-key write lock and versioned keys that reject stale overwrites.' },
      ] },
      { t: 'Databases at Scale', d: 'Indexing, replication, and read/write splits.', status: 'done', meta: '5 lessons · 4h', lessons: [
        { t: 'Indexing for interviews', m: '24 min', p: 'An index is a sorted copy of a column. Name the query that the index serves, its selectivity, and its maintenance cost, and you have answered 90% of indexing questions.' },
        { t: 'Replication models', m: '27 min', p: 'Primary-replica gives read scaling; multi-primary gives write locality. Every replication model is a trade between consistency, availability, and latency — say which you are buying.' },
        { t: 'Read replicas and sharding', m: '31 min', p: 'Read replicas scale reads, not writes. Sharding scales both but moves the complexity to keys, joins, and rebalancing. Reach for replicas first, shard when writes are the bottleneck.' },
      ] },
      { t: 'Queues & Async', d: 'Decoupling work with message queues.', status: 'current', meta: '3 lessons · 2h', lessons: [
        { t: 'Sync vs. async', m: '17 min', p: 'Synchronous calls are easy to reason about and hard to scale. Async work decouples producers from consumers but needs queues, retries, and an answer to "what if this never finishes?".' },
        { t: 'At-least-once delivery', m: '23 min', p: 'Queues guarantee delivery, not deduplication. Make every consumer idempotent so that at-least-once becomes effectively exactly-once.' },
        { t: 'Dead-letter queues', m: '19 min', p: 'Messages that poison the queue need a holding area. A DLQ with alerting turns silent failures into an operational queue you can triage on Monday instead of discovering Friday.' },
      ] },
      { t: 'Consensus & Consistency', d: 'CAP, quorums, and when you really need consensus.', status: 'locked', meta: '4 lessons · 3h', lessons: [
        { t: 'CAP, practically', m: '21 min', p: 'CAP is a thought experiment: during a partition you choose consistency or availability. Real systems make the same trade per operation — choose per operation, not per product.' },
        { t: 'Quorum reads and writes', m: '26 min', p: 'A quorum of reads plus a quorum of writes guarantees at least one node has the newest data. Tune the numbers: W + R > N is the whole theorem.' },
        { t: 'Raft in one lesson', m: '29 min', p: 'Raft elects one leader, and only the leader accepts writes. Followers replicate committed entries, and a majority acknowledges every commit. It is consensus by simplicity, not magic.' },
      ] },
      { t: 'The Interview Loop', d: 'Driving the conversation, whiteboarding, and closing.', status: 'locked', meta: '3 lessons · 2h', lessons: [
        { t: 'Framing the problem', m: '16 min', p: 'The first five minutes set the tone: restate the problem, list the requirements, and write down the constraints. Interviews are won by candidates who control the frame.' },
        { t: 'Driving the design', m: '22 min', p: 'Move from requirements to components in order: data model, APIs, storage, then the interesting bottleneck. Keep naming trade-offs out loud so the interviewer sees the reasoning.' },
        { t: 'Closing strong', m: '14 min', p: 'End by reviewing the design, naming its two biggest risks, and what you would build first. A calm closing reinforces the image of an engineer who can ship.' },
      ] },
    ],
  },
  {
    id: 'sql',
    eyebrow: 'Learning path · 5,403 learners',
    title: 'SQL to Data Engineer',
    description: 'From SELECT * to real pipelines: modeling, transforms, and warehouse design.',
    stats: [
      { value: '10', label: 'Modules' },
      { value: '30h', label: 'Est. time' },
      { value: '0 / 10', label: 'Completed' },
    ],
    percent: 0,
    modules: [
      { t: 'Query Fundamentals', d: 'Joins, aggregations, and window functions that make or break pipelines.', status: 'current', meta: '6 lessons · 4h', lessons: [
        { t: 'Joins, explained visually', m: '24 min', p: 'A join is a lookup, not a mystery: for each row on one side, find matching rows on the other. The four kinds differ only in what happens to rows without a match.' },
        { t: 'GROUP BY and HAVING', m: '21 min', p: 'GROUP BY collapses rows into groups; aggregates summarize each group. HAVING filters the groups after aggregation, while WHERE filters rows before it — that ordering is the entire lesson.' },
        { t: 'Window functions', m: '30 min', p: 'Window functions compute aggregates without collapsing rows. The PARTITION BY clause defines the window, and ORDER BY inside it defines what "running" means.' },
      ] },
      { t: 'Modeling', d: 'Star schemas, dbt, and the shapes data likes.', status: 'locked', meta: '5 lessons · 4h', lessons: [
        { t: 'Star schema basics', m: '26 min', p: 'A star schema has one fact table surrounded by dimension tables. The shape is boring on purpose: boring makes aggregates fast and the model explainable to anyone.' },
        { t: 'dbt fundamentals', m: '33 min', p: 'dbt turns SQL into a DAG of transformations with tests and documentation. Each model is a SELECT that other models can reference, and lineage falls out for free.' },
        { t: 'Incremental models', m: '28 min', p: 'Incremental models reprocess only new rows instead of the whole table. The catch is that updates to old rows are invisible, so choose your incremental strategy against how data actually changes.' },
      ] },
      { t: 'Pipelines & Orchestration', d: 'Airflow, idempotency, and alerting on failures.', status: 'locked', meta: '5 lessons · 4h', lessons: [
        { t: 'DAGs in Airflow', m: '27 min', p: 'An Airflow DAG is a graph of tasks with dependencies and a schedule. Keep tasks idempotent and the DAG re-runnable, and you can rebuild any day of history.' },
        { t: 'Idempotent runs', m: '22 min', p: 'A run is idempotent if re-running it produces the same result as running it once. Write pipelines so that any retry lands in the same state — it is the cheapest insurance you will ever buy.' },
        { t: 'Observability and alerts', m: '19 min', p: 'A pipeline you cannot see is a pipeline that will page you at 3am. Alert on business outcomes (rows delivered, freshness), not on log lines you have never actually read.' },
      ] },
      { t: 'Warehouse Performance', d: 'Clustering, partitioning, and query cost.', status: 'locked', meta: '4 lessons · 3h', lessons: [
        { t: 'Partitioning', m: '23 min', p: 'Partitioning splits a table by a column so queries touch only the slices they need. Choose the partition key from the most common filter — usually a date — and keep partitions uniform.' },
        { t: 'Clustering keys', m: '20 min', p: 'Clustering orders data within partitions to make correlated columns cheap to read. It is free only when the clustering key matches how your queries actually filter.' },
        { t: 'Query profiling', m: '25 min', p: 'Profiling turns "this query is slow" into a number and a culprit: the scan, the join order, or the spill. Profile before you index, and index only what the profile names.' },
      ] },
    ],
  },
];

/* ============ COMMUNITY ============ */

export const commPills = ['All', 'Unanswered', 'Frontend', 'Backend', 'Career'];

export const commQ = [
  {
    id: 'useEffect-twice',
    t: 'Why does useEffect fire twice in dev but not in production?',
    b: "I keep seeing double network calls locally and it's making debugging harder than it should be...",
    tags: ['react', 'hooks'], v: 214, r: 23, best: 1, time: '2h ago',
    replies: [
      { name: 'Sana Liu', time: '2h ago', v: 34, text: "It's StrictMode intentionally mounting components twice in development to surface side effects that are unsafe for the future concurrent rendering. Your effects run twice so bugs in them are loud. Nothing runs twice in production." },
      { name: 'Jon Kim', time: '1h ago', v: 12, text: 'Wrap it in a cleanup-safe pattern: make the effect idempotent and return a cleanup that cancels the first run. Then double-invocation is harmless by design.' },
    ],
  },
  {
    id: 'rust-2026',
    t: 'Is it still worth learning Rust in 2026 for backend services?',
    b: "Weighing it against just getting really good at Go for the team's next service...",
    tags: ['career', 'rust'], v: 98, r: 41, best: 0, time: '5h ago',
    replies: [
      { name: 'Priya Lobo', time: '4h ago', v: 18, text: 'If you own the infrastructure, Rust is worth it. If you just need CRUD services, the team shipping speed in Go wins. The answer is about where your leverage is, not the language.' },
      { name: 'Mina Wu', time: '3h ago', v: 9, text: 'Learn it anyway — even a working-knowledge level changes how you reason about memory and concurrency in every other language you use.' },
    ],
  },
  {
    id: 'api-versioning',
    t: 'How do you version a public API without breaking every client?',
    b: "We're about to ship v2 and I want to avoid the pain our last migration caused...",
    tags: ['api-design', 'backend'], v: 156, r: 17, best: 1, time: '1d ago',
    replies: [
      { name: 'Devon Cole', time: '22h ago', v: 41, text: 'Version in the URL for the first few majors, but plan for compatibility headers by v3. Keep deprecated fields alive for at least two release windows and log usage so you know when to cut.' },
      { name: 'Theo Nakamura', time: '20h ago', v: 15, text: 'The part everyone forgets: write the migration guide BEFORE the code. Clients that know what is coming file half the tickets.' },
    ],
  },
  {
    id: 'staff-senior',
    t: "What's the actual difference between a staff and senior title day-to-day?",
    b: "Curious how scope changes beyond 'more meetings'...",
    tags: ['career'], v: 76, r: 29, best: 0, time: '2d ago',
    replies: [
      { name: 'Ana Wells', time: '2d ago', v: 27, text: 'Seniors own deliverables; staff own outcomes across teams. The meetings are a symptom — the real shift is that ambiguity stops being optional for you.' },
      { name: 'Rhea Kapoor', time: '1d ago', v: 11, text: 'You write less code and more leverage: design docs, alignment, and unblocking the right things. Measure it by what ships because you existed.' },
    ],
  },
];

export const topTags = ['react', 'system-design', 'postgres', 'career', 'typescript'];

/* ============ DASHBOARD ============ */

export const stats = [
  { l: 'Articles read', v: '142', d: '+18 this month', c: '#F59E0B', icon: '📖' },
  { l: 'Solutions saved', v: '37', d: '+6 this month', c: '#F97316', icon: '🔖' },
  { l: 'Learning streak', v: '23 days', d: 'Personal best', c: '#22B573', icon: '🔥' },
  { l: 'Contributions', v: '8', d: '+2 this month', c: '#C2410C', icon: '✍️' },
];

export const learningProgress = [
  { label: 'React Developer Path', value: 38 },
  { label: 'System Design Basics', value: 72 },
  { label: 'SQL Fundamentals', value: 100 },
];

/* ============ HELPERS ============ */

export function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ph(a, b) {
  return `linear-gradient(135deg, ${a}, ${b})`;
}
export const blogPosts = [
  {
    id: 'stale-cache',
    category: 'SYSTEMS DESIGN · CACHING',
    title:
      'Why your read-through cache serves stale data under load — and two fixes that actually hold',
    author: { name: 'Rhea Kapoor', initials: 'RK', meta: 'Staff Engineer · Updated Jul 29 · 11 min read' },
    comments: 34,
    tocProgress: 42,
    hero: ['#1B2140', '#0B0E1A', '#2A1B3D'],
    toc: [
      'The stale-cache problem',
      'Why the race happens',
      'Fix 1 — Lock on write',
      'Fix 2 — Versioned keys',
      'Which one to pick',
      'FAQ',
    ],
    blocks: [
      { t: 'p', html: '<strong>The setup is deceptively simple:</strong> a read-through cache sits in front of your database. On a miss, you read from the source of truth, write the value into the cache, and return it. It works flawlessly until two things happen at once — a write to the database and a cache refill for the same key — and now half your fleet is serving an answer that\'s already wrong.' },
      { t: 'h2', text: 'Why the race happens' },
      { t: 'p', html: 'The failure isn\'t in either operation individually. It\'s in the ordering between them. A refill that started before an update can finish — and write — after it, silently overwriting the correct value with a stale one. No error is thrown. Nothing looks broken. The cache is simply confident and incorrect.' },
      { t: 'callout', type: 'warn', title: 'Common mistake', text: 'Adding a short TTL doesn\'t fix the race — it only shortens the window during which customers see the wrong price. The bug is still there.' },
      { t: 'h2', text: 'Fix 1 — Lock on write' },
      { t: 'p', html: 'The most direct fix is a per-key write lock: any write to the source of truth acquires a lock on that key, invalidates the cache entry, and releases the lock only after both have completed. Any refill that arrives mid-write blocks briefly rather than racing.' },
      { t: 'code', filename: 'cache.ts', lang: 'TypeScript', lines: [
        [['kw', 'async function'], ['txt', ' '], ['fn', 'writeThrough'], ['txt', '(key, value) {'], ['n', '']],
        [['txt', '  '], ['kw', 'const'], ['txt', ' release = '], ['kw', 'await'], ['txt', ' lock.acquire(key);'], ['n', '']],
        [['txt', '  '], ['kw', 'try'], ['txt', ' {'], ['n', '']],
        [['txt', '    '], ['kw', 'await'], ['txt', ' db.write(key, value);'], ['n', '']],
        [['txt', '    '], ['kw', 'await'], ['txt', ' cache.delete(key);'], ['com', ' // invalidate, don\'t overwrite'], ['n', '']],
        [['txt', '  '], ['txt', '} '], ['kw', 'finally'], ['txt', ' { release(); }'], ['n', '']],
        [['txt', '}'], ['n', '']],
      ] },
      { t: 'h2', text: 'Fix 2 — Versioned keys' },
      { t: 'p', html: 'If locking adds too much latency for your write path, attach a monotonic version to every cached value and reject any write whose version is older than what\'s already stored. This trades a small amount of memory for lock-free correctness.' },
      { t: 'callout', type: 'tip', title: 'Worth knowing', text: 'Versioned keys also make your cache safe to warm from multiple regions at once, which a global lock cannot.' },
      { t: 'h2', text: 'Which one to pick' },
      { t: 'ul', items: [
        '<strong>Choose locking</strong> when writes are infrequent and correctness matters more than write latency.',
        '<strong>Choose versioning</strong> when you\'re multi-region, or writes are frequent enough that locking would create contention.',
        '<strong>Avoid</strong> relying on TTL alone — it hides the symptom, not the cause.',
      ] },
    ],
    faqs: faqs,
    comments: comments,
    collection: articleCollection,
    popular: popularThisWeek,
  },
  {
    id: 'rsc',
    category: 'FRONTEND · REACT',
    title: 'React Server Components: what actually renders where',
    author: { name: 'Ana Wells', initials: 'AW', meta: 'Frontend Engineer · Updated Jul 28 · 9 min read' },
    comments: 21,
    tocProgress: 35,
    hero: ['#0E2A47', '#101B33', '#1A2842'],
    toc: ['Client vs. server, once and for all', 'The one-line mental model', 'When streaming changes things', 'Common footguns', 'FAQ'],
    blocks: [
      { t: 'p', html: '<strong>The one sentence version:</strong> Server Components run once on the server and ship zero JavaScript; Client Components run where the user can see them. Everything else is decoration.' },
      { t: 'h2', text: 'The one-line mental model' },
      { t: 'p', html: 'If a component fetches data, reads secrets, or touches files — make it a Server Component. If it holds interactive state, listens to events, or uses browser APIs — make it a Client Component. Most trees are a thin server branch with client leaves.' },
      { t: 'callout', type: 'tip', title: 'The rule of thumb', text: 'A Server Component can render a Client Component, but a Client Component cannot import a Server Component. The boundary is explicit — and that\'s the whole trick.' },
      { t: 'code', filename: 'app/page.tsx', lang: 'TypeScript', lines: [
        [['com', '// server component — no bundle, no hydration'], ['n', '']],
        [['kw', 'async function'], ['txt', ' '], ['fn', 'Dashboard'], ['txt', '() {'], ['n', '']],
        [['txt', '  '], ['kw', 'const'], ['txt', ' user = '], ['kw', 'await'], ['txt', ' db.getUser();'], ['n', '']],
        [['txt', '  '], ['kw', 'return'], ['txt', ' <ClientCounter user={user} />;'], ['n', '']],
        [['txt', '}'], ['n', '']],
      ] },
      { t: 'h2', text: 'When streaming changes things' },
      { t: 'p', html: 'Streaming means the server ships the skeleton immediately and fills in slower chunks as they resolve. The user sees something useful in the first round-trip instead of a spinner for the whole page.' },
      { t: 'h2', text: 'Common footguns' },
      { t: 'ul', items: [
        'Passing Date objects or functions across the boundary — they don\'t serialize.',
        'Marking the whole tree a Client Component because one leaf needs state.',
        'Assuming SSR and Server Components are the same thing.',
      ] },
    ],
    faqs: [
      { q: 'Do Server Components work with client-side routing?', a: 'Yes — only the pieces that change get refetched, and shared server data is cached per request.' },
      { q: 'Is this replacing Suspense?', a: 'No — Suspense is the mechanism RSC streaming builds on; they compose, not compete.' },
    ],
    comments: [
      { initials: 'PL', name: 'Priya Lobo', time: '1 day ago', text: 'This finally made the client/server boundary click for me. The thin server branch with client leaves image is staying in my head.' },
    ],
    collection: [
      { n: '01', text: 'Server Components: the mental model' },
      { n: '02', text: 'Streaming SSR from first principles' },
    ],
    popular: [
      { n: '↑', text: 'Postgres index bloat: a field guide' },
      { n: '↑', text: 'Pricing your first B2B SaaS product' },
    ],
  },
  {
    id: 'staff-offer',
    category: 'CAREER · COMPENSATION',
    title: 'Negotiating your first staff engineer offer',
    author: { name: 'Devon Cole', initials: 'DC', meta: 'Staff Engineer · Updated Jul 27 · 6 min read' },
    comments: 17,
    tocProgress: 60,
    hero: ['#2A1B3D', '#0E0A1A', '#1B2140'],
    toc: ['Why staff offers differ', 'Know your walk-away', 'The three levers', 'Anchoring tactics that work', 'FAQ'],
    blocks: [
      { t: 'p', html: '<strong>Staff offers are negotiated differently</strong> because the bar is scope, not years. Recruiters expect you to ask; the market window for staff roles is narrow, so conversations move fast.' },
      { t: 'h2', text: 'Know your walk-away' },
      { t: 'p', html: 'Before any conversation, write down the number where the answer is "no thanks". It converts every counteroffer from a stress test into a binary decision and removes the pressure that kills negotiations.' },
      { t: 'callout', type: 'warn', title: 'Common mistake', text: 'Anchoring to your current salary leaks leverage before you\'ve made a single ask. Let them open with a number, or state a range built from market data, never your history.' },
      { t: 'h2', text: 'The three levers' },
      { t: 'ul', items: [
        '<strong>Base salary</strong> — hardest to move, so negotiate it first.',
        '<strong>Equity</strong> — most flexible lever at staff level; ask about refreshers, not just the grant.',
        '<strong>Sign-on & start date</strong> — cash today beats promises later, especially for cliffs.',
      ] },
      { t: 'h2', text: 'Anchoring tactics that work' },
      { t: 'p', html: 'Always negotiate with two offers in play. The simplest way to raise any lever is a competing term sheet — and the second-best way is a genuine deadline from your side.' },
    ],
    faqs: [
      { q: 'How much can staff offers actually move?', a: 'Base rarely moves more than 5–10%, but equity and sign-on can move 30% or more when there\'s competition.' },
      { q: 'Should I share my current comp?', a: 'Only if required by law in your jurisdiction — otherwise deflect with a market-based range.' },
    ],
    comments: [
      { initials: 'MW', name: 'Mina Wu', time: '3 days ago', text: 'The "binary decision" framing for walk-away numbers is genuinely useful. Saved this.' },
    ],
    collection: [
      { n: '01', text: 'Staff engineer scope, demystified' },
      { n: '02', text: 'Leveling at scale: what actually counts' },
    ],
    popular: [
      { n: '↑', text: 'React Server Components, explained simply' },
      { n: '↑', text: 'Postgres index bloat: a field guide' },
    ],
  },
  {
    id: 'pg-bloat',
    category: 'DATABASES · POSTGRES',
    title: 'Diagnosing Postgres index bloat before it pages you',
    author: { name: 'Priya Nair', initials: 'PN', meta: 'Data Engineer · Updated Jul 26 · 13 min read' },
    comments: 29,
    tocProgress: 75,
    hero: ['#0B3B2E', '#0A1F1C', '#1B2140'],
    toc: ['What bloat actually is', 'The three symptoms', 'Measuring it in one query', 'VACUUM vs. REINDEX', 'FAQ'],
    blocks: [
      { t: 'p', html: '<strong>Bloat is the gap between what an index occupies and what it must.</strong> Postgres never rewrites pages in place — every update leaves dead tuples behind until VACUUM reclaims them, and an index can hold millions of dead entries that slow every scan.' },
      { t: 'h2', text: 'The three symptoms' },
      { t: 'ul', items: [
        'Index scans slowing down while the table stays the same size.',
        'VACUUM running longer and longer, yet never finishing.',
        'Disk growth that doesn\'t match row counts.',
      ] },
      { t: 'h2', text: 'Measuring it in one query' },
      { t: 'code', filename: 'bloat.sql', lang: 'SQL', lines: [
        [['kw', 'SELECT'], ['txt', ' s.relname, s.n_dead_tup,'], ['n', '']],
        [['txt', '  pg_size_pretty(s.relpages * 8192) '], ['kw', 'AS'], ['txt', ' size'], ['n', '']],
        [['kw', 'FROM'], ['txt', ' pg_stat_user_tables s'], ['n', '']],
        [['kw', 'WHERE'], ['txt', ' s.n_dead_tup > 50000'], ['n', '']],
        [['kw', 'ORDER BY'], ['txt', ' s.n_dead_tup '], ['kw', 'DESC'], ['txt', ';'], ['n', '']],
      ] },
      { t: 'callout', type: 'tip', title: 'Read it weekly', text: 'A dead-tuple count growing faster than VACUUM can keep up is your early warning. Catch it here and you\'ve saved yourself a pager.' },
      { t: 'h2', text: 'VACUUM vs. REINDEX' },
      { t: 'p', html: 'VACUUM reclaims space at the heap level; REINDEX rebuilds the index structure itself. When bloat is inside the index, vacuuming alone never helps — reindexing (or CONCURRENTLY, to avoid locking writes) is the actual fix.' },
    ],
    faqs: [
      { q: 'How often should I reindex?', a: 'Only when the bloat query says so. Scheduled reindexes on healthy tables are busywork — and REINDEX CONCURRENTLY has real overhead.' },
      { q: 'Does autovacuum handle all of this?', a: 'Autovacuum handles the heap. Index bloat is the case it reliably misses.' },
    ],
    comments: [
      { initials: 'JK', name: 'Jon Kim', time: '5 days ago', text: 'The one-query measurement went straight into our runbook. The CONCURRENTLY pointer saved a Friday.' },
    ],
    collection: [
      { n: '01', text: 'Autovacuum tuning in practice' },
      { n: '02', text: 'Explain plans for index scans' },
    ],
    popular: [
      { n: '↑', text: 'Why your read-through cache serves stale data' },
      { n: '↑', text: 'Pricing your first B2B SaaS product' },
    ],
  },
];


/* ============ FOOTER & POLICIES ============ */

export const socialLinks = [
  { id: 'x', label: 'X (Twitter)', url: 'https://x.com/signal' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/signal' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/signal' },
  { id: 'youtube', label: 'YouTube', url: 'https://youtube.com/@signal' },
];

export const policyDocs = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: Aug 08, 2026',
    sections: [
      {
        heading: 'Information we collect',
        body: 'Account details you provide at signup (name, email, handle), content you publish, reading history used for your dashboard, and device-level analytics such as browser type and approximate region. Payments are processed by our provider and we never see your full card number.',
      },
      {
        heading: 'How your data is used',
        body: 'Your information powers the dashboard, personalizes topic suggestions, moderates abuse, and improves the product. We do not sell personal data and we do not run third-party ad trackers. Marketing emails are opt-in only.',
      },
      {
        heading: 'Data retention',
        body: 'Account data is kept for as long as your account exists. Analytics are aggregated and anonymized after 13 months. Deleted content is removed from public views immediately and purged from backups within 60 days.',
      },
      {
        heading: 'Cookies and local storage',
        body: 'We use browser storage for theme, settings, and session tokens only. You can clear these at any time without losing your account. Disabling all storage will break personalization but the core reading experience keeps working.',
      },
      {
        heading: 'Your rights and choices',
        body: 'You can export, correct, or delete your data from Settings or by writing to privacy@signal.dev. We respond to all requests within 30 days. You may also object to analytics collection at any time.',
      },
      {
        heading: 'Children',
        body: 'Signal is intended for users 16 and older. If we learn that a child under 16 has an account, we delete it promptly and notify the guardian.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: Aug 08, 2026',
    sections: [
      {
        heading: 'Accepting these terms',
        body: 'By creating an account or using Signal you agree to these terms. If you use the platform on behalf of a company, that company accepts them too. If you do not agree, please do not use the service.',
      },
      {
        heading: 'Accounts',
        body: 'You are responsible for your credentials and for everything posted from your account. Keep your password secret, use two-factor authentication, and notify us at security@signal.dev if you suspect unauthorized access.',
      },
      {
        heading: 'Content you publish',
        body: 'You keep ownership of your work. Publishing grants us a non-exclusive license to store, display, and distribute it on Signal, including in recommendations and search. You can edit or remove your content anytime.',
      },
      {
        heading: 'Acceptable use',
        body: 'No spam, malware, phishing, harassment, or infringement. Do not attempt to bypass rate limits or scrape the platform at scale. We may remove content and suspend accounts that violate these rules, with notice where possible.',
      },
      {
        heading: 'Third-party content',
        body: 'Links to external sites are not endorsements. Content from other users is theirs, not ours. Report violations through the moderation flow and we will review them within one business day.',
      },
      {
        heading: 'Disclaimers and liability',
        body: 'The service is provided "as is" without warranties. To the maximum extent permitted by law, Signal is not liable for indirect or consequential damages. Nothing in these terms limits rights that cannot be waived.',
      },
      {
        heading: 'Termination',
        body: 'You may close your account at any time. We may suspend accounts that breach these terms, and we will refund any unused prepaid time in good standing. Sections about ownership and liability survive termination.',
      },
      {
        heading: 'Contact',
        body: 'Questions about these terms? Write to legal@signal.dev and our team will get back to you within five business days.',
      },
    ],
  },
  security: {
    title: 'Security',
    updated: 'Last updated: Aug 08, 2026',
    sections: [
      {
        heading: 'Account security',
        body: 'Passwords are salted and hashed with Argon2id — we never store or log plain-text passwords. Sessions use short-lived rotating tokens, and logins from a new device trigger a verification prompt. Two-factor authentication is available in Settings.',
      },
      {
        heading: 'Data protection at rest and in transit',
        body: 'All traffic is served over TLS 1.3. Sensitive data is encrypted at rest with AES-256, and backups are encrypted with separate keys stored in a hardware security module. We restrict internal access to production data to a small, audited team.',
      },
      {
        heading: 'Content and platform safety',
        body: 'Uploads are scanned for malware before publication. We run automated detection for phishing and spam, and every community report is triaged by a human moderator. Confirmed malicious content is removed within 24 hours.',
      },
      {
        heading: 'Vulnerability disclosure',
        body: 'We welcome responsible disclosure at security@signal.dev. Please do not test against production data or other users. Good-faith researchers are never prosecuted, and verified findings are publicly acknowledged after the fix ships.',
      },
      {
        heading: 'Incident response',
        body: 'If a breach exposes personal data, we notify affected users within 72 hours with details of what happened, what was exposed, and the steps we have taken. We also publish a post-incident summary on the site for significant events.',
      },
      {
        heading: 'Contact',
        body: 'Urgent security issues: security@signal.dev (PGP key published on our security.txt). Non-urgent questions: security@signal.dev with an expected reply within two business days.',
      },
    ],
  },
};

/* ============ INFO PAGES (footer routes) ============ */

export const infoPages = {
  guidelines: {
    title: 'Community Guidelines',
    desc: 'The rules that keep Signal useful for everyone',
    sections: [
      { heading: 'Be respectful', body: 'Disagree with the idea, not the person. Ad hominem attacks, trolling, and harassment get content removed and accounts suspended — no exceptions based on tenure or follower count. Praise or criticize the work, never the author.' },
      { heading: 'Cite your sources', body: 'Claims about performance, best practices, or industry facts should link to evidence. Unverified "trust me" answers are the fastest way to lose credibility on Signal. When in doubt, show your working — a runnable repro beats a confident paragraph.' },
      { heading: 'No spam or plagiarism', body: 'Do not republish others’ work without credit, stuff keywords into answers, or promote products you did not disclose an interest in. Original, first-hand experience is what we reward. Quoting with a source link is always welcome; passing off work as your own is not.' },
      { heading: 'Declare conflicts of interest', body: 'If you profit when someone clicks your answer — affiliate links, your own product, a paid course — say so up front. Transparency is the difference between a recommendation and an ad.' },
      { heading: 'Keep it constructive', body: 'Every answer should teach something. If a post is wrong, show the correction with an example instead of just downvoting. Signal works because good answers compound — assume good faith and edit generously.' },
      { heading: 'Comment sections', body: 'Comments are for sharpening answers, not for side arguments. Off-topic threads get collapsed, and repeat offenders lose commenting privileges. Take long disagreements to DMs or start your own post.' },
      { heading: 'Moderation', body: 'Reports are reviewed by human moderators within one business day. If you disagree with a decision, reply to the notification and a second reviewer will look at it. Appeals are always judged by someone other than the original moderator.' },
    ],
  },
  analytics: {
    title: 'Analytics',
    desc: 'Everything about how you use Signal, at a glance',
    intro: 'Your personal analytics across reading, learning and contributing. All numbers update live from your activity.',
    metrics: [
      { l: 'Articles read', v: '142', d: '+18 this month' },
      { l: 'Solutions saved', v: '37', d: '+6 this month' },
      { l: 'Learning streak', v: '23 days', d: 'Personal best' },
      { l: 'Contributions', v: '8', d: '+2 this month' },
    ],
    progress: [
      { label: 'React Developer Path', value: 38 },
      { label: 'System Design Basics', value: 72 },
      { label: 'SQL Fundamentals', value: 100 },
    ],
    sections: [
      { heading: 'Reading activity', body: 'Time spent on solutions and articles, your most-read categories (Frontend 41%, Databases 27%, Career 19%), and your average session length of 14 minutes. Reading history powers your dashboard and nothing else — it is never shown to other users.' },
      { heading: 'Learning progress', body: 'Path completion is tracked per module. Finishing a path unlocks the path badge on your profile. The bars above update the moment you complete a lesson.' },
      { heading: 'Contributions', body: 'Every published solution, answer, and article counts toward your contribution score. The top contributors each week get a featured spot in the community section.' },
      { heading: 'Privacy by default', body: 'Your personal numbers are visible only to you. Aggregated site-wide statistics help us improve Signal, but nothing individual is ever exported to third parties. You can reset reading history from Settings at any time.' },
    ],
  },
  about: {
    title: 'About Signal',
    desc: 'Where practitioners bring hard problems and leave with working answers',
    sections: [
      { heading: 'Our mission', body: 'Technical knowledge is scattered across blog graveyards and outdated forum threads. Signal exists to make it searchable, structured, and current — so what you learn today becomes someone else’s shortcut tomorrow.' },
      { heading: 'Our story', body: 'Signal started in 2024 as an internal answer vault for a twelve-person engineering team. Three quarters of it was rediscovering decisions the same team had already made. We opened it to the public in 2025, and 240,000 builders have joined since.' },
      { heading: 'Who we are', body: 'A small team of 14 engineers, writers, and designers across 9 time zones. We publish, teach, and moderate the platform ourselves — our incentives are aligned with yours, and no answer on Signal is paid to rank higher.' },
      { heading: 'What we believe', body: 'Depth beats volume. First-hand experience beats opinion. Attribution beats aggregation. Every product decision we make starts from those three rules — including which posts get promoted and which get demoted.' },
      { heading: 'The name', body: 'Signal — the thing a good answer sends: a clear, unambiguous message that you can act on. If a post does not change what you would do next, it does not deserve to be called a solution.' },
    ],
  },
  careers: {
    title: 'Careers at Signal',
    desc: 'Help us build the reference library for practitioners',
    intro: 'We are hiring for judgment over years of experience. Remote-first, async, four-day default week.',
    roles: [
      { title: 'Senior Frontend Engineer', team: 'Product', loc: 'Remote (EMEA/AMER)', type: 'Full-time' },
      { title: 'Backend Engineer', team: 'Platform', loc: 'Remote (global)', type: 'Full-time' },
      { title: 'Platform Engineer', team: 'Infra', loc: 'Remote (global)', type: 'Full-time' },
      { title: 'Product Designer', team: 'Design', loc: 'Remote (global)', type: 'Full-time' },
      { title: 'Content Editor', team: 'Editorial', loc: 'Remote (global)', type: 'Contract' },
    ],
    sections: [
      { heading: 'Why Signal', body: 'Small team, large impact: your work ships to hundreds of thousands of engineers. We are remote-first, asynchronous, and publish our own engineering notes in public — no internal docs graveyard here.' },
      { heading: 'Hiring process', body: 'A 30-minute intro call, a paid take-home task, and two panel interviews. No whiteboard trivia, no multi-round gauntlets. You will hear back within a week of every stage, and you keep the take-home if you want it.' },
      { heading: 'Benefits', body: 'Competitive salary and equity, four-day default week, 6 weeks vacation, home-office budget, and a learning stipend for books and courses — because we practice what we publish.' },
      { heading: 'Apply', body: 'Send a short note plus anything public you are proud of (a repo, a post, a talk) to jobs@signal.dev. A cover letter is nice; a link to work we can actually read is better.' },
    ],
  },
  press: {
    title: 'Press',
    desc: 'Coverage, assets, and interviews',
    sections: [
      { heading: 'Recent coverage', body: 'Signal was featured in the 2026 "Tools we actually use" roundups by three developer newsletters, and our post on React Server Components was cited by engineering teams at two public companies and taught in one university course.' },
      { heading: 'Press kit', body: 'The full brand kit — logo variants (light/dark/mono), product screenshots, founder headshots, and a one-page boilerplate — is available on request. Editorial use is free with attribution: "Image courtesy of Signal".' },
      { heading: 'Interviews', body: 'Founders and engineers are available for podcasts, AMAs, and written interviews. We talk about platform engineering, knowledge management, and what running a publisher-style product teaches you about trust.' },
      { heading: 'Stats you can cite', body: '240,000 registered builders · 12,400 published solutions · 1.8M answers read per month · 99.97% content uptime in 2026. All figures as of the last full month.' },
      { heading: 'Media contact', body: 'Write to press@signal.dev with your outlet, deadline, and a short brief. We reply within one business day and can move faster for breaking deadlines.' },
    ],
  },
  contact: {
    title: 'Contact',
    desc: 'We answer every channel within one business day',
    channels: [
      { label: 'Support', email: 'support@signal.dev', desc: 'Accounts, billing, and bugs — include your handle and browser version' },
      { label: 'Moderation', email: 'mods@signal.dev', desc: 'Appeals and sensitive reports about content or accounts' },
      { label: 'Security', email: 'security@signal.dev', desc: 'Vulnerability reports — PGP key published in our security.txt' },
      { label: 'Legal', email: 'legal@signal.dev', desc: 'Takedown requests and legal questions' },
      { label: 'Press', email: 'press@signal.dev', desc: 'Media requests, interviews, and press kit access' },
      { label: 'Jobs', email: 'jobs@signal.dev', desc: 'Applications and questions about open roles' },
    ],
    sections: [
      { heading: 'Office hours', body: 'For anything that needs a human voice, our team runs open office hours every Tuesday and Thursday (16:00–17:00 UTC) — no appointment needed, drop in and say hi.' },
      { heading: 'What to include', body: 'For fast replies, include your handle, the page or post you are asking about, and a one-line summary in the subject. Bug reports are fastest when they include the browser version and a screenshot or repro.' },
      { heading: 'Response times', body: 'Support and moderation: within one business day. Security: same-day acknowledgement, fix status within 72 hours. Legal: within five business days. Press: within one business day.' },
    ],
  },
};

/* ============ POTD ANSWERS ============ */

export const potdAnswers = [
  {
    id: 'a1',
    author: 'Rhea Kapoor',
    role: 'Staff Engineer · Systems',
    time: '2h ago',
    votes: 128,
    best: true,
    body: 'You are looking at a classic read-through cache stampede with a stale-write window. Staging worked because traffic was serial; production is concurrent.\n\nThe race: two requests miss, both read from the DB, both populate the cache. A third request reads the old value right in the gap, or an expired TTL lets a reader through while a writer is mid-flight. The junior engineer\'s fix fails because they only invalidated on write — invalidation alone leaves the read path racing.\n\nThe two fixes that actually hold:\n\n1. Single-flight population: only one request fetches from the DB on a miss; the rest wait on the same promise. This collapses the stampede and makes the cache the single writer.\n2. Locked reads (a "read-your-writes" barrier): readers that detect an in-flight refresh wait for it instead of returning the stale value.\n\nIf you also need freshness under heavy write skew, version keys: cache value as {v: seq, data}, and readers refuse any v older than the last committed write they can observe.',
  },
  {
    id: 'a2',
    author: 'Devon Cole',
    role: 'Principal Engineer · Data Infra',
    time: '5h ago',
    votes: 96,
    best: false,
    body: 'The shortest diagnosis: your cache has no notion of freshness, so it happily serves a stale value the instant a write commits elsewhere.\n\nMinimal fix, in order of complexity:\n\n- TTL with jitter so the whole fleet does not expire at once.\n- On write, bump a generation counter and include it in the key (cache:v17). Readers doing read-your-writes look up by the generation they expect.\n- Only then add single-flight, because without it your 10x traffic just turns one stale read into ten simultaneous DB calls.\n\nWrite-through with a durable log beats cache-aside here: every write goes to the log, the cache subscribes, and the "source of truth" is a replayable stream instead of a mutable DB row.',
  },
  {
    id: 'a3',
    author: 'Priya Nair',
    role: 'Senior Backend Engineer',
    time: '9h ago',
    votes: 71,
    best: false,
    body: 'Everyone is answering "what race", so let me answer "why staging was clean": your staging environment had one replica. A single process means the cache read and the DB write are serialized in the same heap, so the window never opened. Production has N replicas — each has its own local state, and they do not coordinate.\n\nReproduce it in staging by running two replicas and a script that writes every 50ms while readers hammer the key. You will see the stale window within minutes.\n\nThen fix with single-flight + read-your-writes as the other answers say. Also add a metric: "stale reads served" — you cannot fix what you cannot measure.',
  },
  {
    id: 'a4',
    author: 'Tomás Rivera',
    role: 'Backend Engineer',
    time: '1d ago',
    votes: 54,
    best: false,
    body: 'A pragmatic answer from someone who has lived this: accept eventual consistency for the 99.9% and make the stale window tiny.\n\n- TTL: 30s with ±10s jitter.\n- Background refresh: a single sweeper warms the key 5s before expiry instead of letting readers do it.\n- Invalidation on write: delete, not overwrite. Overwriting can re-order older data after newer data.\n\nYou will still have a 5–50ms window under extreme skew. If your product can tolerate that (most can — it is prices, not balances), ship it and move on. If not, you need the versioned read-your-writes design.',
  },
  {
    id: 'a5',
    author: 'Maya Lindqvist',
    role: 'Systems Engineer',
    time: '1d ago',
    votes: 23,
    best: false,
    body: 'Nobody mentioned the cheapest check: is the cache even your bottleneck? Profile first.\n\nIf the DB read is 2ms and the cache hit is 0.5ms, a 25% hit rate is fine — add an index, not a cache. The bug here is interesting, but the fix you ship should be the one that keeps prices fresh, not the one that is elegant. Single-flight is worth it; distributed locking around a per-key cache write is over-engineering for most teams.',
  },
];
