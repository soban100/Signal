import { useState } from 'react';
import { hero, potd } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

const field = 'px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 w-full';

const defaults = {
  hero: { eyebrow: hero.eyebrow, title: hero.title, subtitle: hero.subtitle },
  potd: {
    eyebrow: potd.eyebrow,
    title: potd.title,
    description: potd.description,
    tags: potd.tags.join(', '),
    cta: potd.cta,
  },
  footer: { tagline: '', rightText: '' },
};

export default function ProblemOfTheDayAdmin() {
  const [home, setHome] = useState(() => read('home', defaults));

  const patch = (fieldName, value) =>
    setHome((h) => ({ ...h, potd: { ...h.potd, [fieldName]: value } }));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Problem of the day</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          The curated challenge shown on the home page.
        </p>
      </div>

      <Section title="Challenge" desc="Shown in the 'Problem of the day' card on the home page">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Eyebrow</span>
            <input className={field} value={home.potd.eyebrow} onChange={(e) => patch('eyebrow', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Title</span>
            <input className={field} value={home.potd.title} onChange={(e) => patch('title', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Description</span>
            <textarea className={`${field} min-h-[90px] resize-y`} value={home.potd.description} onChange={(e) => patch('description', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Tags (comma separated)</span>
            <input className={field} value={home.potd.tags} onChange={(e) => patch('tags', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Button label</span>
            <input className={field} value={home.potd.cta} onChange={(e) => patch('cta', e.target.value)} />
          </label>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>
    </>
  );
}
