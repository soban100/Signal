import { ZapIcon } from '../ui/Icons';

export default function TopicCard({ topic, onClick }) {
  return (
    <div
      className="group p-5 rounded-m bg-surface border border-border transition-[transform,box-shadow,border-color] ease-out duration-200 relative overflow-hidden hover:-translate-y-[3px] hover:shadow-m hover:border-transparent"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center mb-3.5 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-6" style={{ background: topic.c + '22' }}>
        <ZapIcon width="18" height="18" stroke={topic.c} />
      </div>
      <h4 className="text-[15px] font-semibold">{topic.t}</h4>
      <p className="text-[12.5px] text-ink-3 mt-[5px] leading-relaxed">{topic.d}</p>
      <div className="flex gap-3.5 mt-3.5 text-[11.5px] text-ink-3 font-mono">
        <span>{topic.n}</span>
        <span>{topic.f} followers</span>
      </div>
    </div>
  );
}
