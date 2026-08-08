import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hero, heroPlaceholders, trending } from '../../data';
import { CheckIcon } from '../ui/Icons';

const adminHome = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-home'));
  } catch {
    return null;
  }
};

const DEFAULT_CHIPS = ['React Server Components', 'Postgres indexing', 'Pricing a SaaS product'];
const DEFAULT_NEW_TOPICS = ['Database Engineering', 'Cloud & DevOps', 'Mobile Development', 'Security & Privacy'];

export default function SplitScreen({ eyebrow = hero.eyebrow, title = hero.title, subtitle = hero.subtitle }) {
  const [value, setValue] = useState('');
  const navigate = useNavigate();
  const split = adminHome()?.hero?.split || {};

  const runSearch = (term) => {
    const t = (term || value).trim();
    if (t) navigate(`/search?q=${encodeURIComponent(t)}`);
  };

  const searchPlaceholder = split.searchPlaceholder || heroPlaceholders[0];
  const searchButton = split.searchButton || 'Search';
  const chips = split.chips?.length ? split.chips : DEFAULT_CHIPS;
  const whatsNewLabel = split.whatsNewLabel || "What's new";
  const whatsNewHeading = split.whatsNewHeading || 'Fresh on Signal';
  const newTopicsLabel = split.newTopicsLabel || 'Newly added topics';
  const newTopics = split.newTopics?.length ? split.newTopics : DEFAULT_NEW_TOPICS;
  const trendingLabel = split.trendingLabel || 'Trending solutions';
  const trendingItems = split.trending?.length ? split.trending : trending;
  const linkLabel = split.linkLabel || 'Browse featured topics';

  return (
    <div className="grid md:grid-cols-2 border border-black/10 rounded-m overflow-hidden shadow-m">
      <div className="min-w-0 bg-black text-white p-8 md:p-12 flex flex-col animate-[splitLeft_.9s_cubic-bezier(.4,0,.2,1)_forwards]">
        <div className="inline-flex items-center gap-2 py-1.5 pl-2 pr-3.5 rounded-full bg-white/10 border border-white/15 text-[12.5px] font-semibold text-white/90 self-start animate-[fadeIn_.6s_ease_.45s_both]">
          <span className="w-[7px] h-[7px] rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan" /> {eyebrow}
        </div>
        <h1 className="font-display text-[34px] md:text-[38px] font-bold tracking-[-.01em] mt-6 leading-[1.12] animate-[fadeIn_.6s_ease_.55s_both]">
          {title[0]}
          <br />
          {title[1]}
          <br />
          <span className="bg-linear-to-r from-blue-600 via-violet to-cyan bg-clip-text text-transparent">{title[2]}</span>
        </h1>
        <p className="text-white/70 text-[15.5px] leading-relaxed mt-5 max-w-[460px] animate-[fadeIn_.6s_ease_.65s_both]">{subtitle}</p>
        <div className="mt-8 animate-[fadeIn_.6s_ease_.75s_both]">
          <form
            className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-s px-4 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              runSearch();
            }}
          >
            <input
              className="flex-1 min-w-0 bg-transparent text-white text-sm outline-none placeholder:text-white/40"
              placeholder={searchPlaceholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="px-4 py-2 rounded-s bg-linear-to-r from-blue-600 via-violet to-cyan text-white text-[13px] font-semibold">
              {searchButton}
            </button>
          </form>
          <div className="flex gap-2 flex-wrap mt-4">
            {chips.map((c) => (
              <button
                key={c}
                className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 text-[12.5px] font-medium transition-colors duration-150 hover:border-white/40 hover:text-white"
                onClick={() => runSearch(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="min-w-0 bg-black text-white p-8 md:p-12 flex flex-col animate-[splitRight_.9s_cubic-bezier(.4,0,.2,1)_forwards]">
        <div className="font-mono text-[11px] tracking-[.09em] uppercase text-white/50 font-medium animate-[fadeIn_.6s_ease_.45s_both]">{whatsNewLabel}</div>
        <h2 className="font-display text-[22px] font-bold mt-2 animate-[fadeIn_.6s_ease_.55s_both]">{whatsNewHeading}</h2>

        <div className="flex flex-col gap-5 mt-7">
          <div className="animate-[fadeIn_.6s_ease_.7s_both]">
            <div className="text-[10.5px] font-mono tracking-[.09em] uppercase text-white/40 mb-2">{newTopicsLabel}</div>
            <ul className="flex flex-col gap-2">
              {newTopics.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-white/85 text-[13.5px]">
                  <CheckIcon width="13" height="13" stroke="#4ADE80" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-[fadeIn_.6s_ease_.85s_both]">
            <div className="text-[10.5px] font-mono tracking-[.09em] uppercase text-white/40 mb-2">{trendingLabel}</div>
            <ul className="flex flex-col gap-2">
              {trendingItems.map((s) => (
                <li key={s.id || s.title} className="flex items-center justify-between gap-3 text-[13.5px]">
                  <span className="text-white/85 truncate">{s.title}</span>
                  <span className="text-white/40 font-mono text-[11.5px] shrink-0">{s.views}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-8 animate-[fadeIn_.6s_ease_1s_both]">
          <a href="#featured" className="inline-flex items-center gap-2 text-[13px] font-semibold text-white/80 hover:text-white transition-colors duration-150">
            {linkLabel} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
