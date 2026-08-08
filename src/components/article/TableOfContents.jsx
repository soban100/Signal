import { useEffect, useState } from 'react';
import Eyebrow from '../ui/Eyebrow';

export default function TableOfContents({ items, targets = [], activeIndex = 0, progress = 42 }) {
  const [active, setActive] = useState(activeIndex);

  useEffect(() => {
    if (!targets.length) return;
    const onScroll = () => {
      let current = 0;
      targets.forEach((t, i) => {
        const el = document.getElementById(t);
        if (el && el.getBoundingClientRect().top <= 150) current = i;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [targets]);

  const go = (i) => {
    setActive(i);
    document.getElementById(targets[i])?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="sticky top-24 hidden lg:block">
      <Eyebrow>On this page</Eyebrow>
      {items.map((item, i) => (
        <a
          key={item}
          href={targets[i] ? `#${targets[i]}` : undefined}
          className={`block border-l-2 border-border-soft py-[7px] pl-[14px] text-[12.5px] leading-[1.4] text-ink-3 transition-all duration-150 hover:text-ink ${i === active ? 'border-blue-600 font-semibold text-ink' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go(i);
          }}
        >
          {item}
        </a>
      ))}
      <div className="mt-5 h-[3px] w-full overflow-hidden rounded-[3px] bg-border-soft">
        <div className="h-full rounded-[3px] bg-linear-to-r from-blue-600 via-violet to-cyan" style={{ width: `${progress}%` }} />
      </div>
    </aside>
  );
}
