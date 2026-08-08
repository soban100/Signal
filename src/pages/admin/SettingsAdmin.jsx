import { useState } from 'react';
import { read, SaveBar, Section, ToggleRow, write } from './adminUtils.jsx';

export default function SettingsAdmin() {
  const [site, setSite] = useState(() => read('site', { announcement: '', showAnnouncement: false }));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">Settings</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Site-wide configuration shown across the user panel.
        </p>
      </div>

      <Section title="Announcement" desc="A banner shown at the top of every user page">
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
            <span>Announcement message</span>
            <input
              className="w-full px-3 py-2 rounded-s border border-border bg-surface-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
              placeholder="e.g. New topics are live — check them out"
              value={site.announcement}
              onChange={(e) => setSite({ ...site, announcement: e.target.value })}
            />
          </label>
          <ToggleRow
            label="Show announcement banner"
            desc="Display the message at the top of every page"
            value={site.showAnnouncement}
            onChange={(v) => setSite({ ...site, showAnnouncement: v })}
          />
          <SaveBar onSave={() => write('site', site)} />
        </div>
      </Section>

      <Section title="About this panel" desc="Architecture">
        <div className="flex flex-col gap-1.5 text-[13px] text-ink-2 leading-relaxed">
          <p>
            The admin panel runs on its own route tree (<code className="font-mono text-[12px] text-blue-700">/admin/*</code>) —
            fully separate from the user panel shell. Changes are persisted to{' '}
            <code className="font-mono text-[12px] text-blue-700">signal-admin-*</code> keys and are picked up
            immediately by the user side (topics, hidden posts, hidden collections, announcement banner).
          </p>
          <p>Published user content is managed per type: blog posts and articles.</p>
        </div>
      </Section>
    </>
  );
}
