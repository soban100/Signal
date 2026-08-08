import ProgressBar from '../ui/ProgressBar';

export default function ProgressPanel({ title = 'Learning progress', items }) {
  return (
    <div className="bg-surface border border-border rounded-m p-5 mb-[18px]">
      <h5 className="text-[12px] uppercase tracking-[.05em] text-ink-3 mb-4 font-mono font-medium">{title}</h5>
      {items.map((item) => (
        <div key={item.label}>
          <div className="flex justify-between text-[12.5px] mb-2">
            <span>{item.label}</span>
            <span>{item.value}%</span>
          </div>
          <ProgressBar value={item.value} />
        </div>
      ))}
    </div>
  );
}
