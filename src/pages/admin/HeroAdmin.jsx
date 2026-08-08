import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { hero, heroPlaceholders } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

const field = 'px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 w-full';

const defaults = {
  hero: {
    eyebrow: hero.eyebrow,
    title: hero.title,
    subtitle: hero.subtitle,
    split: {
      searchPlaceholder: heroPlaceholders[0],
      searchButton: 'Search',
      chips: ['React Server Components', 'Postgres indexing', 'Pricing a SaaS product'],
      whatsNewLabel: "What's new",
      whatsNewHeading: 'Fresh on Signal',
      newTopicsLabel: 'Newly added topics',
      newTopics: ['Database Engineering', 'Cloud & DevOps', 'Mobile Development', 'Security & Privacy'],
      trendingLabel: 'Trending solutions',
      trending: [],
      linkLabel: 'Browse featured topics',
    },
  },
  potd: { eyebrow: '', title: '', description: '', tags: '', cta: '' },
  footer: { tagline: '', rightText: '' },
};

const addItem = (arr, value, key = '') =>
  value.trim()
    ? [...arr, key ? { title: value.trim(), views: '—' } : value.trim()]
    : arr;

export default function HeroAdmin() {
  const [home, setHome] = useState(() => {
    const h = read('home', defaults);
    if (!h.hero.split) h.hero.split = defaults.hero.split;
    return h;
  });

  const patch = (fieldName, value) =>
    setHome((h) => ({ ...h, hero: { ...h.hero, [fieldName]: value } }));

  const patchSplit = (fieldName, value) =>
    setHome((h) => ({ ...h, hero: { ...h.hero, split: { ...h.hero.split, [fieldName]: value } } }));

  const title = home.hero.title;
  const split = home.hero.split;

  const [chipDraft, setChipDraft] = useState('');
  const [topicDraft, setTopicDraft] = useState('');
  const [trendingDraft, setTrendingDraft] = useState('');

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Hero Section</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          The landing header users see first on the home page — headline, search, quick chips and the "What's new" panel.
        </p>
      </div>

      <Section title="Headline" desc="Left panel — shown above the search">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Eyebrow badge</span>
            <input className={field} value={home.hero.eyebrow} onChange={(e) => patch('eyebrow', e.target.value)} />
          </label>
          {[0, 1, 2].map((i) => (
            <label key={i} className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
              <span>Headline line {i + 1}</span>
              <input className={field} value={title[i]} onChange={(e) => patch('title', title.map((t, k) => (k === i ? e.target.value : t)))} />
            </label>
          ))}
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Subtitle</span>
            <textarea className={`${field} min-h-[80px] resize-y`} value={home.hero.subtitle} onChange={(e) => patch('subtitle', e.target.value)} />
          </label>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>

      <Section title="Search & quick chips" desc="The search bar under the headline">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Search placeholder</span>
            <input className={field} value={split.searchPlaceholder} onChange={(e) => patchSplit('searchPlaceholder', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Search button label</span>
            <input className={field} value={split.searchButton} onChange={(e) => patchSplit('searchButton', e.target.value)} />
          </label>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] text-ink-2">Quick chips</span>
          <div className="flex flex-wrap gap-2">
            {split.chips.map((c, i) => (
              <span key={c + i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-border-soft text-[12.5px] text-ink-2 font-mono">
                {c}
                <button className="text-ink-3 hover:text-danger transition-colors duration-150" aria-label={`Remove ${c}`} onClick={() => patchSplit('chips', split.chips.filter((_, k) => k !== i))}>
                  <X size="12" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 mt-1">
            <input
              className={`${field} max-w-[320px]`}
              placeholder="Add a chip…"
              value={chipDraft}
              onChange={(e) => setChipDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  patchSplit('chips', addItem(split.chips, chipDraft));
                  setChipDraft('');
                }
              }}
            />
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-s bg-surface border border-border text-[12.5px] font-semibold text-ink-2 transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
              onClick={() => {
                patchSplit('chips', addItem(split.chips, chipDraft));
                setChipDraft('');
              }}
            >
              <Plus size="13" /> Add
            </button>
          </div>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>

      <Section title="Right panel — What's new" desc="The second half of the split screen">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Section label</span>
            <input className={field} value={split.whatsNewLabel} onChange={(e) => patchSplit('whatsNewLabel', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Heading</span>
            <input className={field} value={split.whatsNewHeading} onChange={(e) => patchSplit('whatsNewHeading', e.target.value)} />
          </label>
        </div>

        <div className="flex flex-col gap-3 mb-4">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>New topics label</span>
            <input className={field} value={split.newTopicsLabel} onChange={(e) => patchSplit('newTopicsLabel', e.target.value)} />
          </label>
          <span className="text-[13px] text-ink-2">Newly added topics</span>
          <div className="flex flex-col gap-2">
            {split.newTopics.map((t, i) => (
              <div key={t + i} className="flex items-center gap-2">
                <input className={field} value={t} onChange={(e) => patchSplit('newTopics', split.newTopics.map((x, k) => (k === i ? e.target.value : x)))} />
                <button className="p-2 rounded-s text-ink-3 transition-colors duration-150 hover:bg-danger-bg hover:text-danger shrink-0" aria-label="Remove topic" onClick={() => patchSplit('newTopics', split.newTopics.filter((_, k) => k !== i))}>
                  <Trash2 size="14" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input className={`${field} max-w-[320px]`} placeholder="Add a topic…" value={topicDraft} onChange={(e) => setTopicDraft(e.target.value)} onKeyDown={(e) => {
              if (e.key === 'Enter') {
                patchSplit('newTopics', addItem(split.newTopics, topicDraft));
                setTopicDraft('');
              }
            }} />
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-s bg-surface border border-border text-[12.5px] font-semibold text-ink-2 transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
              onClick={() => {
                patchSplit('newTopics', addItem(split.newTopics, topicDraft));
                setTopicDraft('');
              }}
            >
              <Plus size="13" /> Add
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-4">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Trending label</span>
            <input className={field} value={split.trendingLabel} onChange={(e) => patchSplit('trendingLabel', e.target.value)} />
          </label>
          <span className="text-[13px] text-ink-2">Trending solutions {split.trending.length > 0 && `(${split.trending.length})`}</span>
          {split.trending.length > 0 && (
            <div className="flex flex-col gap-2">
              {split.trending.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input className={field} value={s.title} onChange={(e) => patchSplit('trending', split.trending.map((x, k) => (k === i ? { ...x, title: e.target.value } : x)))} />
                  <input className={`${field} max-w-[120px]`} value={s.views} onChange={(e) => patchSplit('trending', split.trending.map((x, k) => (k === i ? { ...x, views: e.target.value } : x)))} />
                  <button className="p-2 rounded-s text-ink-3 transition-colors duration-150 hover:bg-danger-bg hover:text-danger shrink-0" aria-label="Remove item" onClick={() => patchSplit('trending', split.trending.filter((_, k) => k !== i))}>
                    <Trash2 size="14" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <p className="text-[12px] text-ink-3">
            {split.trending.length === 0
              ? 'Empty — the platform trending list is shown. Add your own below to override it.'
              : 'Leave a row blank and remove it to fall back to the platform list.'}
          </p>
          <div className="flex gap-2">
            <input className={`${field} max-w-[320px]`} placeholder="Add a trending solution…" value={trendingDraft} onChange={(e) => setTrendingDraft(e.target.value)} onKeyDown={(e) => {
              if (e.key === 'Enter') {
                patchSplit('trending', addItem(split.trending, trendingDraft));
                setTrendingDraft('');
              }
            }} />
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-s bg-surface border border-border text-[12.5px] font-semibold text-ink-2 transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
              onClick={() => {
                patchSplit('trending', addItem(split.trending, trendingDraft));
                setTrendingDraft('');
              }}
            >
              <Plus size="13" /> Add
            </button>
          </div>
        </div>

        <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
          <span>Bottom link label</span>
          <input className={field} value={split.linkLabel} onChange={(e) => patchSplit('linkLabel', e.target.value)} />
        </label>
        <SaveBar onSave={() => write('home', home)} />
      </Section>
    </>
  );
}
