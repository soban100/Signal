import { useState } from 'react';
import { footerColumns, socialLinks } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils';

const field = 'px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 w-full';
const rowBtn =
  'px-2.5 py-1.5 rounded-s border border-border text-[12px] font-semibold text-ink-3 transition-colors duration-150 hover:text-ink cursor-pointer';

export default function HomeContentAdmin() {
  const [home, setHome] = useState(() =>
    read('home', {
      hero: { eyebrow: '', title: ['', '', ''], subtitle: '' },
      potd: { eyebrow: '', title: '', description: '', tags: '', cta: '' },
      footer: {
        tagline: '',
        rightText: '',
        socials: socialLinks.map((s) => ({ id: s.id, label: s.label, url: s.url })),
        privacyUrl: '/privacy',
        termsUrl: '/terms',
        securityUrl: '/security',
      },
    }),
  );
  const [socialDraft, setSocialDraft] = useState({ label: '', url: '' });

  const patch = (area, fieldName, value) =>
    setHome((h) => ({ ...h, [area]: { ...h[area], [fieldName]: value } }));

  const addSocial = () => {
    if (!socialDraft.label.trim() || !socialDraft.url.trim()) return;
    setHome((h) => ({
      ...h,
      footer: {
        ...h.footer,
        socials: [
          ...h.footer.socials,
          { id: `s-${Date.now()}`, label: socialDraft.label.trim(), url: socialDraft.url.trim() },
        ],
      },
    }));
    setSocialDraft({ label: '', url: '' });
  };

  const removeSocial = (id) =>
    setHome((h) => ({
      ...h,
      footer: { ...h.footer, socials: h.footer.socials.filter((s) => s.id !== id) },
    }));

  const patchSocial = (id, fieldName, value) =>
    setHome((h) => ({
      ...h,
      footer: {
        ...h.footer,
        socials: h.footer.socials.map((s) => (s.id === id ? { ...s, [fieldName]: value } : s)),
      },
    }));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Home Content</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Edit the home page footer: tagline, social media links and legal routes. Hero and problem of the day have their own sections.
        </p>
      </div>

      <Section title="Footer" desc={`Platform link columns: ${footerColumns.map((c) => c.title).join(', ')}`}>
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Tagline pill</span>
            <input className={field} placeholder="e.g. A knowledge platform for people who'd rather solve the problem" value={home.footer.tagline} onChange={(e) => patch('footer', 'tagline', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Bottom-right text</span>
            <input className={field} placeholder="e.g. Made for people who build things." value={home.footer.rightText} onChange={(e) => patch('footer', 'rightText', e.target.value)} />
          </label>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>

      <Section
        title="Social media"
        desc="Shown under the brand in the footer. Icon is picked automatically from the label (x, github, linkedin, youtube)."
      >
        <div className="flex flex-col divide-y divide-border-soft">
          {home.footer.socials.map((s) => (
            <div key={s.id} className="flex items-center gap-3 py-2.5">
              <span className="font-mono text-[11.5px] text-ink-3 w-[88px] shrink-0">#{s.id.split('-').slice(-1)[0]}</span>
              <input className={field} placeholder="Label, e.g. GitHub" value={s.label} onChange={(e) => patchSocial(s.id, 'label', e.target.value)} />
              <input className={field} placeholder="https://..." value={s.url} onChange={(e) => patchSocial(s.id, 'url', e.target.value)} />
              <button className={rowBtn} onClick={() => removeSocial(s.id)}>
                Remove
              </button>
            </div>
          ))}
          {home.footer.socials.length === 0 && (
            <p className="py-4 text-[12.5px]" style={{ color: 'var(--ink-3)' }}>
              No social links — the footer falls back to the platform defaults.
            </p>
          )}
        </div>
        <div className="flex items-center gap-3 pt-3 border-t border-border-soft">
          <input className={field} placeholder="Label, e.g. Mastodon" value={socialDraft.label} onChange={(e) => setSocialDraft((d) => ({ ...d, label: e.target.value }))} />
          <input
            className={field}
            placeholder="https://..."
            value={socialDraft.url}
            onChange={(e) => setSocialDraft((d) => ({ ...d, url: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && addSocial()}
          />
          <button className="px-3 py-2 rounded-s bg-ink text-surface text-[12px] font-semibold cursor-pointer" onClick={addSocial}>
            Add link
          </button>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>

      <Section title="Legal routes" desc="Where the Legal column links point. Privacy policy and Terms pages are managed under Policies in the sidebar.">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Privacy policy route</span>
            <input className={field} placeholder="/privacy" value={home.footer.privacyUrl} onChange={(e) => patch('footer', 'privacyUrl', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Terms route</span>
            <input className={field} placeholder="/terms" value={home.footer.termsUrl} onChange={(e) => patch('footer', 'termsUrl', e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Security route</span>
            <input className={field} placeholder="/security" value={home.footer.securityUrl} onChange={(e) => patch('footer', 'securityUrl', e.target.value)} />
          </label>
        </div>
        <SaveBar onSave={() => write('home', home)} />
      </Section>
    </>
  );
}
