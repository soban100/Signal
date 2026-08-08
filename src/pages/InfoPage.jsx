import { useParams } from 'react-router-dom';
import { infoPages } from '../data';
import { PageHeader } from '../components';

const pageKeys = ['guidelines', 'analytics', 'about', 'careers', 'press', 'contact'];

export default function InfoPage() {
  const { page } = useParams();
  const key = pageKeys.includes(page) ? page : 'about';
  const doc = infoPages[key];

  return (
    <>
      <PageHeader title={doc.title} desc={doc.desc} />
      <div className="flex flex-col gap-7 mt-[18px] max-w-[760px]">
        {key === 'analytics' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {doc.metrics.map((m) => (
                <div key={m.l} className="bg-surface border border-border rounded-m p-4">
                  <div className="text-[11px] font-mono uppercase tracking-[.06em] text-ink-3 mb-2">{m.l}</div>
                  <div className="font-display text-[22px] font-bold">{m.v}</div>
                  <div className="text-[11px] mt-1 text-ink-3">{m.d}</div>
                </div>
              ))}
            </div>
            <div className="bg-surface border border-border rounded-m p-6">
              <h3 className="font-mono text-[11px] tracking-[.08em] uppercase text-ink-3 font-semibold mb-4">
                Learning progress
              </h3>
              <div className="flex flex-col gap-4">
                {doc.progress.map((p) => (
                  <div key={p.label}>
                    <div className="flex justify-between text-[12.5px] mb-1.5">
                      <span className="text-ink font-medium">{p.label}</span>
                      <span className="font-mono text-ink-3">{p.value}%</span>
                    </div>
                    <div className="h-[6px] rounded-full bg-border-soft overflow-hidden">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan transition-[width] duration-500 ease-out"
                        style={{ width: `${p.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {key === 'careers' && doc.roles && (
          <div className="bg-surface border border-border rounded-m overflow-hidden divide-y divide-border-soft">
            {doc.roles.map((r) => (
              <div key={r.title} className="flex items-center gap-3 px-5 py-3.5 hover:bg-border-soft/50 transition-colors duration-150">
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium text-ink">{r.title}</div>
                  <div className="text-[11.5px] font-mono text-ink-3 mt-0.5">
                    {r.team} · {r.loc}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold shrink-0">
                  {r.type}
                </span>
              </div>
            ))}
          </div>
        )}

        {key === 'contact' && doc.channels && (
          <div className="grid sm:grid-cols-2 gap-3">
            {doc.channels.map((c) => (
              <a
                key={c.email}
                href={`mailto:${c.email}`}
                className="bg-surface border border-border rounded-m p-5 transition-all ease-out duration-150 hover:border-blue-600 hover:shadow-m hover:-translate-y-px"
              >
                <div className="text-[11px] font-mono uppercase tracking-[.06em] text-ink-3 mb-1.5">{c.label}</div>
                <div className="font-mono text-[13px] font-semibold text-blue-700 mb-1">{c.email}</div>
                <div className="text-[12.5px] leading-snug" style={{ color: 'var(--ink-2)' }}>
                  {c.desc}
                </div>
              </a>
            ))}
          </div>
        )}

        {doc.intro && <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{doc.intro}</p>}
        <div className="bg-surface border border-border rounded-m p-7 flex flex-col gap-7">
          {doc.sections.map((s, i) => (
            <section key={i}>
              <h2 className="font-display text-[17px] font-bold mb-2">{s.heading}</h2>
              <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
