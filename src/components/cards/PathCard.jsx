import Eyebrow from '../ui/Eyebrow';

export default function PathCard({ path, onClick }) {
  const segs = [];
  for (let i = 0; i < path.tot; i++) {
    segs.push(<div key={i} className={`h-[5px] flex-1 rounded ${i < path.done ? 'bg-linear-to-r from-blue-600 via-violet to-cyan' : 'bg-border-soft'}`} />);
  }
  return (
    <div className="bg-surface border border-border rounded-m p-[22px] relative overflow-hidden hover:shadow-m" onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <div className="absolute -top-10 -right-10 w-[140px] h-[140px] rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan opacity-15 blur-2xl" />
      <Eyebrow>LEARNING PATH</Eyebrow>
      <h4 style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{path.t}</h4>
      <p style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 5 }}>{path.d}</p>
      <div className="flex items-center gap-[3px] my-3.5">{segs}</div>
      <div className="flex justify-between items-center text-[11.5px] text-ink-3 font-mono">
        <span>{path.mods}</span>
        <span>
          {path.done}/{path.tot} done
        </span>
      </div>
    </div>
  );
}
