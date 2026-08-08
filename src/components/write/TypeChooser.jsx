import { ArrowRight, FileText, Layers } from 'lucide-react';

const CHOICES = [
  {
    id: 'blog',
    icon: FileText,
    label: 'Blog post',
    title: 'A single post',
    desc: 'One focused piece — a story, a tutorial, a thought. Publish it standalone, or convert it into an article later — and back.',
    action: 'Create blog post',
  },
  {
    id: 'article',
    icon: Layers,
    label: 'Article',
    title: 'A collection of posts',
    desc: 'Related posts grouped around one topic. Start with a single post and keep adding more — your readers follow the whole collection.',
    action: 'Create article',
  },
];

export default function TypeChooser({ onPick }) {
  return (
    <div className="max-w-[820px] mx-auto p-6">
      <div className="max-w-[760px] mx-auto pt-8">
        <span className="font-mono text-[11.5px] tracking-[.09em] uppercase text-ink-3 font-medium">NEW CONTENT</span>
        <h1 className="font-display text-[30px] font-bold mt-2 mb-2">What are you writing today?</h1>
        <p className="text-[15px] text-ink-2 max-w-[540px] leading-relaxed mb-8">
          Choose how your content will grow — you can always upgrade a blog post into an article later.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {CHOICES.map((c) => {
            const Icon = c.icon;
            return (
              <button key={c.id} className="flex flex-col items-start gap-3 text-left bg-surface border border-border rounded-l p-6 transition-colors duration-150 hover:border-blue-600 hover:shadow-m [&_b]:text-[15px] [&_p]:text-[13px] [&_p]:text-ink-2 [&_p]:leading-relaxed" onClick={() => onPick(c.id)}>
                <span className="flex items-center justify-center w-10 h-10 rounded-s bg-blue-50 text-blue-600">
                  <Icon size="22" />
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[.09em] text-blue-600 font-semibold">{c.label}</span>
                <b>{c.title}</b>
                <p>{c.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 mt-1">
                  {c.action} <ArrowRight size="14" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}