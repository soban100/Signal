import Eyebrow from '../ui/Eyebrow';
import { CheckIcon, ClockIcon, SunIcon } from '../ui/Icons';

export function RoadmapItem({ module, index, selected, onSelect }) {
  const { status } = module;
  const locked = status === 'locked';
  const icon =
    status === 'done' ? (
      <CheckIcon width="16" height="16" stroke="#fff" />
    ) : selected ? (
      <SunIcon width="18" height="18" stroke="var(--blue-600)" />
    ) : (
      <ClockIcon width="18" height="18" />
    );
  return (
    <div
      className="flex gap-[22px] pb-[34px] relative"
      onClick={locked ? undefined : () => onSelect?.(module.t)}
      style={locked ? undefined : { cursor: 'pointer' }}
    >
      <div
        className={`w-[56px] h-[56px] rounded-m shrink-0 flex items-center justify-center relative z-[1] border border-border ${
          status === 'done'
            ? 'bg-linear-to-r from-blue-600 via-violet to-cyan border-none text-white'
            : status === 'current'
              ? 'bg-surface border-2 border-blue-600 shadow-[0_0_0_5px_var(--blue-50)]'
              : 'bg-surface-2 text-ink-3'
        }${selected ? ' border-blue-600 text-blue-600' : ''}`}
      >
        {icon}
      </div>
      <div
        className={`flex-1 bg-surface border border-border rounded-m px-5 py-[18px] mt-0.5${
          selected ? ' border-blue-600 shadow-[0_0_0_3px_var(--blue-50)]' : ''
        }`}
      >
        <Eyebrow>MODULE 0{index + 1}</Eyebrow>
        <h4 style={{ marginTop: 5 }} className="text-[15px] font-semibold">
          {module.t}
        </h4>
        <p className="text-[13px] text-ink-2 mt-[5px] leading-[1.55]">{module.d}</p>
        <div className="flex gap-[14px] mt-3 text-[11px] text-ink-3 font-mono">
          <span>{module.meta}</span>
          <span>
            {status === 'done' ? (
              'Completed'
            ) : selected ? (
              <span className="text-[10px] px-2 py-[3px] rounded-[100px] bg-blue-50 text-blue-700 font-semibold">
                Reading today
              </span>
            ) : (
              'Not started'
            )}
          </span>
        </div>
        {status === 'done' && (
          <div className="flex gap-1.5 mt-3">
            <span className="text-[10px] px-2 py-[3px] rounded-[100px] bg-warning-bg text-warning font-semibold flex items-center gap-[3px]">
              🏆 Badge earned
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Roadmap({ items, selected, onSelect }) {
  return (
    <div className="relative py-5 pb-10">
      <svg className="absolute left-[27px] top-0 bottom-0 w-0.5">
        <line x1="1" y1="0" x2="1" y2="100%" stroke="var(--border)" strokeWidth="2" strokeDasharray="1 0" />
      </svg>
      {items.map((m, i) => (
        <RoadmapItem
          key={m.t}
          module={m}
          index={i}
          selected={selected === m.t}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
