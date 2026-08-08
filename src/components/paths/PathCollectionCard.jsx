import Eyebrow from '../ui/Eyebrow';
import ProgressRing from './ProgressRing';

export default function PathCollectionCard({ collection, onClick }) {
  return (
    <div
      className="bg-surface border border-border rounded-m p-[22px] relative overflow-hidden flex flex-col transition-[box-shadow,transform] duration-150 hover:shadow-m hover:-translate-y-[3px]"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div className="absolute -top-10 -right-10 w-[140px] h-[140px] rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan opacity-14 blur-[20px]" />
      <div className="flex justify-between items-start">
        <Eyebrow>LEARNING PATH</Eyebrow>
        <ProgressRing percent={collection.percent} label="done" size={64} strokeWidth={6} />
      </div>
      <h4 style={{ fontSize: 16, fontWeight: 600, marginTop: 10 }}>{collection.title}</h4>
      <p style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 5, lineHeight: 1.5 }}>
        {collection.description}
      </p>
      <div className="flex justify-between mt-[14px] text-[11.5px] text-ink-3 font-mono">
        <span>{collection.modules.length} modules</span>
        <span>{collection.stats[1].value} est.</span>
      </div>
      <span className="mt-[14px] block text-center text-[12.5px] font-semibold text-blue-700 border border-border rounded-[10px] py-2 transition-colors duration-150 hover:border-blue-600 hover:bg-blue-50">
        Enter collection →
      </span>
    </div>
  );
}
