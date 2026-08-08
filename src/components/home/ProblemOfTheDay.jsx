import Eyebrow from '../ui/Eyebrow';
import Tag from '../ui/Tag';
import Button from '../ui/Button';

export default function ProblemOfTheDay({ title, description, eyebrow, tags, cta, onAttempt }) {
  return (
    <div className="grid grid-cols-[1.1fr_1fr] rounded-l overflow-hidden border border-border bg-surface shadow-m md:grid-cols-1">
      <div className="p-[38px] flex flex-col justify-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="font-display text-[26px] font-semibold my-3 tracking-[-.01em]">{title}</h3>
        <p className="text-ink-2 text-[14.5px] leading-relaxed max-w-[420px]">{description}</p>
        <div className="flex gap-2 mt-[18px] mb-6">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div>
          <Button variant="grad" onClick={onAttempt}>
            {cta}
          </Button>
        </div>
      </div>
      <div className="relative flex items-center justify-center min-h-[280px] bg-[linear-gradient(150deg,#12162a,#1a1030_60%,#08131f)]">
        <svg className="w-[82%] opacity-95" viewBox="0 0 300 200">
          <defs>
            <linearGradient id="pg" x1="0" x2="1">
              <stop offset="0" stopColor="#3355FF" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="100" r="30" fill="none" stroke="url(#pg)" strokeWidth="2" opacity=".8" />
          <circle cx="150" cy="60" r="18" fill="none" stroke="url(#pg)" strokeWidth="2" opacity=".6" />
          <circle cx="230" cy="130" r="24" fill="none" stroke="url(#pg)" strokeWidth="2" opacity=".7" />
          <path
            d="M85 100 Q120 60 132 60 M168 65 Q200 90 206 120"
            stroke="url(#pg)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="4 4"
          />
          <circle cx="60" cy="100" r="4" fill="#22D3EE" />
          <circle cx="150" cy="60" r="4" fill="#7C5CFF" />
          <circle cx="230" cy="130" r="4" fill="#3355FF" />
        </svg>
      </div>
    </div>
  );
}
