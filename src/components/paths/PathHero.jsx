import Eyebrow from '../ui/Eyebrow';
import ProgressRing from './ProgressRing';

export default function PathHero({ eyebrow, title, description, stats, percent, label }) {
  return (
    <div className="flex flex-col sm:flex-row gap-8 sm:gap-9 py-9 pb-11 items-center">
      <div className="flex-1">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display text-[34px] font-bold tracking-[-0.015em]">{title}</h1>
        <p className="text-ink-2 mt-[14px] mb-5 max-w-[480px] leading-[1.65] text-[14.5px]">{description}</p>
        <div className="flex gap-[26px]">
          {stats.map((s) => (
            <div key={s.label}>
              <b className="font-display text-[22px] block">{s.value}</b>
              <span className="text-[11.5px] text-ink-3">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <ProgressRing percent={percent} label={label} />
    </div>
  );
}
