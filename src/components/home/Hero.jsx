import { useState } from 'react';
import { hero, heroChips, heroPlaceholders } from '../../data';
import HeroSearch from './HeroSearch';
import Chip from '../ui/Chip';

export default function Hero({
  eyebrow = hero.eyebrow,
  title = hero.title,
  subtitle = hero.subtitle,
  placeholders = heroPlaceholders,
  chips = heroChips,
  onSearch,
}) {
  const [value, setValue] = useState('');

  return (
    <div className="hero">
      <div className="inline-flex items-center gap-2 py-1.5 pl-2 pr-3.5 rounded-full bg-surface border border-border text-[12.5px] font-semibold text-ink-2 mb-[26px] shadow-s">
        <span className="w-[7px] h-[7px] rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan" /> {eyebrow}
      </div>
      <h1>
        {title[0]}
        <br />
        {title[1]}
        <br />
        <span className="bg-linear-to-r from-blue-600 via-violet to-cyan bg-clip-text text-transparent">{title[2]}</span>
      </h1>
      <p className="mt-[22px] mx-auto max-w-[520px] text-ink-2 text-[16.5px] leading-relaxed">{subtitle}</p>
      <HeroSearch placeholders={placeholders} value={value} onChange={setValue} onSubmit={onSearch} />
      <div className="flex gap-[9px] justify-center flex-wrap mt-[18px]">
        {chips.map((c) => (
          <Chip key={c} onClick={() => setValue(c)}>
            {c}
          </Chip>
        ))}
      </div>
    </div>
  );
}
