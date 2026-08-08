import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { policyDocs } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

const field = 'px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 w-full';
const textarea = 'px-3 py-2.5 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 w-full min-h-[96px] resize-y';
const rowBtn =
  'px-2.5 py-1.5 rounded-s border border-border text-[12px] font-semibold text-ink-3 transition-colors duration-150 hover:text-danger cursor-pointer';

const meta = {
  privacy: { label: 'Privacy Policy', page: '/privacy' },
  terms: { label: 'Terms of Service', page: '/terms' },
  security: { label: 'Security', page: '/security' },
};

export default function PolicyAdmin() {
  const { doc } = useParams();
  const key = meta[doc] ? doc : 'privacy';

  const [policy, setPolicy] = useState(() => {
    const stored = read('policy', {});
    const current = stored[key];
    const def = policyDocs[key];
    return {
      title: current?.title ?? def.title,
      updated: current?.updated ?? def.updated,
      sections: current?.sections ?? def.sections.map((s) => ({ ...s })),
    };
  });

  const [loadedKey, setLoadedKey] = useState(key);

  useEffect(() => {
    if (loadedKey === key) return;
    setLoadedKey(key);
    const stored = read('policy', {});
    const current = stored[key];
    const def = policyDocs[key];
    setPolicy({
      title: current?.title ?? def.title,
      updated: current?.updated ?? def.updated,
      sections: current?.sections ?? def.sections.map((s) => ({ ...s })),
    });
    setHeadingDraft('');
    setBodyDraft('');
  }, [key]);

  const [headingDraft, setHeadingDraft] = useState('');
  const [bodyDraft, setBodyDraft] = useState('');

  const patchSection = (idx, fieldName, value) =>
    setPolicy((p) => ({
      ...p,
      sections: p.sections.map((s, i) => (i === idx ? { ...s, [fieldName]: value } : s)),
    }));

  const removeSection = (idx) =>
    setPolicy((p) => ({ ...p, sections: p.sections.filter((_, i) => i !== idx) }));

  const addSection = () => {
    if (!headingDraft.trim() || !bodyDraft.trim()) return;
    setPolicy((p) => ({
      ...p,
      sections: [...p.sections, { heading: headingDraft.trim(), body: bodyDraft.trim() }],
    }));
    setHeadingDraft('');
    setBodyDraft('');
  };

  const save = () => {
    const stored = read('policy', {});
    write('policy', { ...stored, [key]: { title: policy.title, updated: policy.updated, sections: policy.sections } });
  };

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">{meta[key].label}</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Live on <span className="font-mono text-ink-2">{meta[key].page}</span>. Sections render as headings with body text.
        </p>
      </div>

      <Section title="Document">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Page title</span>
            <input className={field} value={policy.title} onChange={(e) => setPolicy((p) => ({ ...p, title: e.target.value }))} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Updated line</span>
            <input className={field} value={policy.updated} onChange={(e) => setPolicy((p) => ({ ...p, updated: e.target.value }))} />
          </label>
        </div>
      </Section>

      <Section title={`Sections (${policy.sections.length})`} desc="Each section becomes a heading and body paragraph on the public page.">
        <div className="flex flex-col divide-y divide-border-soft">
          {policy.sections.map((s, idx) => (
            <div key={idx} className="flex flex-col gap-2.5 py-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11.5px] text-ink-3 w-5 shrink-0">{idx + 1}.</span>
                <input className={field} value={s.heading} onChange={(e) => patchSection(idx, 'heading', e.target.value)} />
                <button className={rowBtn} onClick={() => removeSection(idx)}>
                  Remove
                </button>
              </div>
              <textarea className={textarea} style={{ marginLeft: 28 }} value={s.body} onChange={(e) => patchSection(idx, 'body', e.target.value)} />
            </div>
          ))}
          {policy.sections.length === 0 && (
            <p className="py-4 text-[12.5px]" style={{ color: 'var(--ink-3)' }}>
              No sections yet — add one below.
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2.5 pt-3 border-t border-border-soft">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11.5px] text-ink-3 w-5 shrink-0">+</span>
            <input className={field} placeholder="Section heading" value={headingDraft} onChange={(e) => setHeadingDraft(e.target.value)} />
          </div>
          <textarea className={textarea} style={{ marginLeft: 28 }} placeholder="Section body…" value={bodyDraft} onChange={(e) => setBodyDraft(e.target.value)} />
          <button
            className="px-3 py-2 rounded-s bg-ink text-surface text-[12px] font-semibold self-start cursor-pointer"
            onClick={addSection}
          >
            Add section
          </button>
        </div>
        <SaveBar onSave={save} />
      </Section>
    </>
  );
}
