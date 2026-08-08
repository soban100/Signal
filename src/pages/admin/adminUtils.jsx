import { useState } from 'react';

export const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`signal-admin-${key}`);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export const write = (key, value) => localStorage.setItem(`signal-admin-${key}`, JSON.stringify(value));

export const readPublished = () => {
  try {
    const p = JSON.parse(localStorage.getItem('signal-published'));
    if (!p) return null;
    if (!p.type) {
      // legacy blog-only payload: { title, json, html, at }
      return { type: 'blog', title: p.title, posts: [{ id: 'post-1', title: p.title, json: p.json, html: p.html }], at: p.at };
    }
    return p;
  } catch {
    return null;
  }
};

export function ToggleRow({ label, desc, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex flex-col gap-0.5 text-sm">
        <b>{label}</b>
        <span>{desc}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        className="group relative w-10 h-[22px] shrink-0 rounded-full bg-border transition-colors duration-150 aria-checked:bg-blue-600 active:scale-95"
        onClick={() => onChange(!value)}
      >
        <span className="absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-surface shadow-s transition-transform duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] group-aria-checked:translate-x-[18px]" />
      </button>
    </div>
  );
}

export function Section({ title, desc, children }) {
  return (
    <section className="bg-surface border border-border rounded-l p-5">
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        {desc && <p className="text-[12px] text-ink-3 mt-0.5">{desc}</p>}
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, sub }) {
  return (
    <div className="bg-surface border border-border rounded-m p-5 transition-[transform,box-shadow] ease-out duration-200 hover:-translate-y-[3px] hover:shadow-m">
      <div className="font-display text-[26px] font-bold animate-[popIn_.35s_ease]">{value}</div>
      <div className="text-[13px] font-semibold mt-1">{label}</div>
      {sub && <div className="text-[11.5px] text-ink-3 mt-0.5 font-mono">{sub}</div>}
    </div>
  );
}

export function SaveBar({ onSave, dirty }) {
  const [flash, setFlash] = useState(false);
  return (
    <div className="flex items-center gap-3 mt-4">
      <button
        className="inline-flex items-center gap-[7px] px-4 py-[9px] rounded-[10px] bg-ink text-bg text-[13px] font-semibold whitespace-nowrap transition-[transform,box-shadow] ease-out duration-150 hover:-translate-y-px hover:shadow-m hover:duration-200 active:translate-y-px active:scale-[.97] active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        onClick={() => {
          onSave();
          setFlash(true);
          setTimeout(() => setFlash(false), 1600);
        }}
      >
        Save changes
      </button>
      {flash && <span className="text-success text-[13px]">Saved ✓</span>}
      {dirty && <span className="text-[12px] text-ink-3 font-mono">unsaved changes</span>}
    </div>
  );
}

export const pill = (active) =>
  `px-2.5 py-1.5 rounded-s text-[11.5px] font-semibold whitespace-nowrap transition-colors duration-150${
    active ? ' bg-blue-600 text-white' : ' bg-border-soft text-ink-3'
  }`;
