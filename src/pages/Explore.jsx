import { useState } from 'react';
import { exploreData, filters } from '../data';
import { Button, FilterBar, PageHeader, SearchBox, SolutionCard } from '../components';

export default function Explore({ onOpenPost }) {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const shown = exploreData.filter((x) => {
    const matchesFilter = active === 'All' || x.cat === active.toUpperCase();
    const matchesQuery =
      !q ||
      x.title.toLowerCase().includes(q) ||
      x.cat.toLowerCase().includes(q) ||
      x.author.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  return (
    <>
      <PageHeader
        title="Explore solutions"
        desc="4,812 solutions across 38 categories"
        action={<Button variant="grad">+ New solution</Button>}
      />
      <div className="mt-5 mb-3.5 max-w-[420px]">
        <SearchBox placeholder="Explore Solutions" shortcut={null} value={query} onChange={setQuery} />
      </div>
      <FilterBar options={filters} active={active} onChange={setActive} />
      {shown.length === 0 ? (
        <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">No solutions match "{query}". Try a different search.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {shown.map((s, i) => (
            <SolutionCard
              key={s.title + i}
              solution={s}
              index={i}
              onClick={() => onOpenPost?.(s.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}
