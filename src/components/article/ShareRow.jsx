import Chip from '../ui/Chip';

export default function ShareRow({ label = 'Was this helpful?', options = ['👍 Yes, saved me', '👎 Not quite'], onVote }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2.5 py-6">
      <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>{label}</span>
      {options.map((o) => (
        <Chip key={o} onClick={() => onVote?.(o)}>
          {o}
        </Chip>
      ))}
    </div>
  );
}
