import { useState } from 'react';
import { bookmarkFilters, exploreData } from '../data';
import { Button, FilterBar, PageHeader, SolutionCard } from '../components';

export default function Bookmarks({ onOpenPost }) {
  const [active, setActive] = useState('All');

  const shown =
    active === 'All'
      ? exploreData.slice(0, 6)
      : exploreData.filter((x) => x.cat === active.toUpperCase()).slice(0, 6);

  return (
    <>
      <PageHeader
        title="Your bookmarks"
        desc="Everything you saved for later — 37 solutions"
        action={<Button>Clear all</Button>}
      />
      <FilterBar options={bookmarkFilters} active={active} onChange={setActive} />
      <div className="grid grid-cols-3 gap-[18px] pb-10 lg:grid-cols-2 md:grid-cols-1">
        {shown.map((s, i) => (
          <SolutionCard
            key={s.title + i}
            solution={s}
            index={i}
            onClick={() => onOpenPost?.(s.id)}
          />
        ))}
      </div>
    </>
  );
}
