import { useEffect, useState } from 'react';

const OFFSET = 96;

export default function SectionNav({ sections }) {
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const ids = sections.map((s) => s.id);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const marks = ids.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + top : Infinity;
      });
      let current = 0;
      for (let i = 0; i < marks.length; i++) {
        if (marks[i] <= top + OFFSET) current = i;
      }
      setActive(current);
      const first = document.getElementById(ids[0]);
      setShow(!!first && first.getBoundingClientRect().top <= OFFSET);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids.join(',')]);

  const goTo = (i) => {
    const el = document.getElementById(ids[i]);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - (OFFSET - 24);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div
      className={`hidden md:block fixed right-1 xl:right-2 top-1/2 -translate-y-1/2 z-30 transition-all duration-300 ease-out${
        show ? ' opacity-100 scale-100 translate-x-0' : ' opacity-0 scale-90 translate-x-3 pointer-events-none'
      }`}
      aria-label="Page sections"
    >
      <div className="flex flex-col items-end gap-[10px] px-[7px] py-3 rounded-s bg-black/10 dark:bg-white/10 backdrop-blur-[8px] border border-black/10 dark:border-white/10 shadow-s">
        {sections.map((s, i) => (
          <button
            key={s.id}
            className="group relative h-[10px] w-full flex items-center justify-end"
            onClick={() => goTo(i)}
            aria-label={s.label}
            aria-current={i === active}
          >
            <span
              className={`rounded-full transition-all duration-200 ease-out${
                i === active
                  ? ' w-[18px] h-[4px] bg-blue-600 shadow-[0_0_8px_rgba(51,85,255,.45)]'
                  : ' w-[9px] h-[3px] bg-border group-hover:bg-ink-3 group-hover:w-[14px]'
              }`}
            />
            <span className="absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-s bg-ink text-bg text-[11.5px] font-semibold whitespace-nowrap opacity-0 translate-x-1 pointer-events-none transition-all duration-150 ease-out group-hover:opacity-100 group-hover:translate-x-0">
              {s.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
