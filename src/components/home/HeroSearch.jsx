import { useEffect, useState } from 'react';
import { SearchIcon } from '../ui/Icons';

export default function HeroSearch({ placeholders, value, onChange, onSubmit, buttonLabel = 'Search' }) {
  const [phIdx, setPhIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setPhIdx((i) => (i + 1) % placeholders.length);
    }, 3200);
    return () => clearInterval(t);
  }, [placeholders.length]);

  const submit = () => onSubmit?.(value);

  return (
    <div className="max-w-[640px] mx-auto mt-[38px] relative">
      <div className="flex items-center gap-3 py-2 pl-[22px] pr-2 rounded-[18px] bg-surface border border-border shadow-l">
        <SearchIcon width="20" height="20" className="shrink-0 text-ink-3" />
        <input
          placeholder={placeholders[phIdx]}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          className="flex-1 border-none bg-transparent font-inherit text-[15.5px] text-ink"
        />
        <button className="flex items-center gap-1.5 px-[18px] py-[11px] rounded-[13px] bg-linear-to-r from-blue-600 via-violet to-cyan text-white text-[13.5px] font-semibold shrink-0" onClick={submit}>
          <SearchIcon width="14" height="14" /> {buttonLabel}
        </button>
      </div>
    </div>
  );
}
