import { useMemo, useState } from 'react';

const SERIES = {
  Views: [820, 940, 1100, 980, 1250, 1420, 1380, 1560, 1710, 1890, 1650, 2120, 2380, 2560],
  Readers: [520, 610, 700, 640, 780, 860, 830, 940, 1020, 1150, 990, 1280, 1400, 1510],
  'Minutes read': [210, 260, 300, 280, 340, 390, 380, 430, 470, 520, 460, 560, 610, 640],
};

const LABELS = ['Aug 1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'];

const W = 640;
const H = 220;
const PAD_X = 8;
const PAD_TOP = 14;
const PAD_BOTTOM = 26;

export default function AnalyticsChart() {
  const [key, setKey] = useState('Views');
  const [hover, setHover] = useState(null);

  const { line, area, points, max, min } = useMemo(() => {
    const data = SERIES[key];
    const maxV = Math.max(...data);
    const minV = Math.min(...data);
    const span = maxV - minV || 1;
    const x = (i) => PAD_X + (i * (W - PAD_X * 2)) / (data.length - 1);
    const y = (v) => PAD_TOP + (1 - (v - minV) / span) * (H - PAD_TOP - PAD_BOTTOM);
    const pts = data.map((v, i) => [x(i), y(v)]);
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    return {
      line: d,
      area: `${d} L${W - PAD_X},${H - PAD_BOTTOM} L${PAD_X},${H - PAD_BOTTOM} Z`,
      points: pts,
      max: maxV,
      min: minV,
    };
  }, [key]);

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (points.length - 1));
    setHover(idx);
  };

  const h = hover !== null ? points[hover] : null;

  return (
    <div className="bg-surface border border-border rounded-l p-5">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-[15px] font-semibold">Activity</h3>
          <p className="text-[11.5px] text-ink-3 font-mono mt-0.5">Last 14 days</p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
          {Object.keys(SERIES).map((k) => (
            <button
              key={k}
              className={`px-3 py-1.5 rounded-s text-[12.5px] text-ink-2 transition-colors duration-150 hover:text-ink${key === k ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
              onClick={() => {
                setKey(k);
                setHover(null);
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className="font-display text-[26px] font-bold">
          {hover !== null ? SERIES[key][hover].toLocaleString() : SERIES[key].reduce((a, b) => a + b, 0).toLocaleString()}
          <span className="text-[12px] text-ink-3 font-mono font-normal ml-2">
            {hover !== null ? `on ${LABELS[hover]}` : `total ${key.toLowerCase()}`}
          </span>
        </div>
      </div>

      <div className="mt-3">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto select-none"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
        >
          {[0, 1, 2, 3].map((i) => {
            const gy = PAD_TOP + (i * (H - PAD_TOP - PAD_BOTTOM)) / 3;
            const val = max - (i * (max - min)) / 3;
            return (
              <g key={i}>
                <line x1={PAD_X} y1={gy} x2={W - PAD_X} y2={gy} stroke="var(--border)" strokeDasharray="3 4" />
                <text x={W - PAD_X} y={gy - 4} textAnchor="end" fontSize="9" fill="var(--ink-3)" fontFamily="monospace">
                  {Math.round(val).toLocaleString()}
                </text>
              </g>
            );
          })}
          <path d={area} fill="url(#chartGrad)" opacity="0.35" />
          <path d={line} fill="none" stroke="#3355FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {hover !== null && (
            <line
              x1={h[0]}
              y1={PAD_TOP}
              x2={h[0]}
              y2={H - PAD_BOTTOM}
              stroke="var(--blue-600)"
              strokeDasharray="3 3"
              opacity="0.6"
            />
          )}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p[0]}
              cy={p[1]}
              r={hover === i ? 5 : 0}
              fill="#3355FF"
              stroke="var(--surface)"
              strokeWidth="2"
              style={{ transition: 'r .12s ease' }}
            />
          ))}
          {LABELS.filter((_, i) => i % 2 === 0).map((l, i) => {
            const idx = i * 2;
            return (
              <text
                key={l}
                x={points[idx][0]}
                y={H - 8}
                textAnchor="middle"
                fontSize="9.5"
                fill="var(--ink-3)"
                fontFamily="monospace"
              >
                {l}
              </text>
            );
          })}
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3355FF" />
              <stop offset="100%" stopColor="#3355FF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
