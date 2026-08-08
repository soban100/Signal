export default function ProgressRing({ percent = 38, label = 'complete', size = 150, strokeWidth = 12 }) {
  const R = 62;
  const CIRC = 2 * Math.PI * R;
  const offset = CIRC * (1 - percent / 100);
  return (
    <svg className="shrink-0 relative" viewBox="0 0 150 150" style={{ width: size, height: size }}>
      <circle cx="75" cy="75" r="62" fill="none" stroke="var(--border-soft)" strokeWidth={strokeWidth} />
      <circle
        cx="75"
        cy="75"
        r="62"
        fill="none"
        stroke="url(#pg2)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={offset}
        transform="rotate(-90 75 75)"
      />
      <defs>
        <linearGradient id="pg2" x1="0" x2="1">
          <stop offset="0" stopColor="#3355FF" />
          <stop offset="0.5" stopColor="#7C5CFF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <text x="75" y="70" textAnchor="middle" fontFamily="Space Grotesk" fontSize="26" fontWeight="700" fill="var(--ink)">
        {percent}%
      </text>
      <text x="75" y="90" textAnchor="middle" fontFamily="Inter" fontSize="11" fill="var(--ink-3)">
        {label}
      </text>
    </svg>
  );
}
