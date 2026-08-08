import { ChevronRightIcon } from './Icons';

export default function SectionHead({ title, desc, link, linkLabel }) {
  return (
    <div className="flex items-end justify-between mb-[26px] gap-5 [&_h2]:font-display [&_h2]:text-[25px] [&_h2]:font-semibold [&_h2]:tracking-[-0.01em]">
      <div>
        <h2>{title}</h2>
        {desc && <div className="text-ink-3 text-[13.5px] mt-[5px]">{desc}</div>}
      </div>
      {link && (
        <a className="text-[12.5px] font-semibold text-ink-2 flex items-center gap-[5px] shrink-0 hover:text-blue-700" href={link}>
          {linkLabel} <ChevronRightIcon width="13" height="13" />
        </a>
      )}
    </div>
  );
}
