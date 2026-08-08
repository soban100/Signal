import { useState } from 'react';
import {
  Bell,
  Check,
  KeyRound,
  Layers,
  Moon,
  Palette,
  PenLine,
  Shield,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`signal-set-${key}`);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};
const write = (key, value) => localStorage.setItem(`signal-set-${key}`, JSON.stringify(value));

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: User, hint: 'How you appear to others' },
  { id: 'appearance', label: 'Appearance', icon: Palette, hint: 'Theme and layout' },
  { id: 'editor', label: 'Editor', icon: PenLine, hint: 'Writing preferences' },
  { id: 'topics', label: 'Topics', icon: Layers, hint: 'Discovery and following' },
  { id: 'notifications', label: 'Notifications', icon: Bell, hint: 'What we send you' },
  { id: 'privacy', label: 'Privacy', icon: Shield, hint: 'Visibility and data' },
  { id: 'account', label: 'Account', icon: KeyRound, hint: 'Security and sign out' },
];

function ToggleRow({ label, desc, value, onChange }) {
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

function SectionSave({ onSave }) {
  const [flash, setFlash] = useState(false);
  return (
    <div className="flex items-center gap-3 mt-4">
      <Button
        onClick={() => {
          onSave();
          setFlash(true);
          setTimeout(() => setFlash(false), 1600);
        }}
      >
        Save changes
      </Button>
      {flash && (
        <span className="flex items-center gap-1.5 text-success text-[13px]">
          <Check size="13" /> Saved
        </span>
      )}
    </div>
  );
}

const EDITOR_KEYS = {
  autoSave: 'autosave',
  autoSaveInterval: 'autosave-interval',
  slashHint: 'slash-hint',
  showWordCount: 'show-word-count',
  defaultCallout: 'default-callout',
};

export default function SettingsPanel({ dark, onToggleDark }) {
  const [section, setSection] = useState('profile');

  const [profile, setProfile] = useState(() => ({
    name: read('profile-name', 'Maya Jensen'),
    username: read('profile-username', '@maya'),
    email: read('profile-email', 'maya@signal.dev'),
    bio: read('profile-bio', 'Building calm software. Writing about systems and craft.'),
  }));

  const [appearance, setAppearance] = useState(() => ({
    theme: read('theme', dark ? 'dark' : 'light'),
    reduceMotion: read('reduce-motion', false),
    compactDensity: read('compact-density', false),
  }));

  const [editor, setEditor] = useState(() => ({
    autoSave: read('autosave', true),
    autoSaveInterval: read('autosave-interval', '1.5'),
    slashHint: read('slash-hint', true),
    showWordCount: read('show-word-count', true),
    defaultCallout: read('default-callout', 'info'),
  }));

  const [notifications, setNotifications] = useState(() => ({
    product: read('notif-product', true),
    digest: read('notif-digest', false),
    comments: read('notif-comments', true),
    mentions: read('notif-mentions', true),
    followers: read('notif-followers', false),
  }));

  const [privacy, setPrivacy] = useState(() => ({
    publicProfile: read('privacy-public', true),
    readingActivity: read('privacy-activity', true),
    shareAnalytics: read('privacy-analytics', false),
  }));

  const [topics, setTopics] = useState(() => ({
    defaultFilter: read('topics-default-filter', 'All'),
    notifyNew: read('topics-notify-new', true),
    showCounts: read('topics-show-counts', true),
  }));

  const [password, setPassword] = useState({ current: '', next: '', confirm: '' });

  const applyTheme = (theme) => {
    setAppearance((a) => ({ ...a, theme }));
    if (theme === 'light' && dark) onToggleDark?.();
    if (theme === 'dark' && !dark) onToggleDark?.();
  };

  const save = (key, value) => {
    write(key, value);
    if (key === 'theme') applyTheme(value);
  };

  return (
    <div className="max-w-[860px] mx-auto p-6">
      <div className="flex flex-col gap-1 mb-8">
        <h1>Settings</h1>
        <p style={{ color: 'var(--ink-3)', fontSize: 13.5 }}>Manage your profile, writing preferences, notifications and account.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-[200px_1fr]">
        <aside className="flex flex-row gap-1 overflow-x-auto pb-1 md:flex-col md:pb-0 md:overflow-visible">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-s text-left text-[13px] text-ink-2 whitespace-nowrap transition-colors duration-150 hover:bg-border-soft hover:text-ink [&_span]:flex [&_span]:flex-col [&_span]:gap-0.5 [&_b]:text-[13px] [&_small]:text-[11px] [&_small]:text-ink-3${section === s.id ? ' bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700 font-semibold' : ''}`}
                onClick={() => setSection(s.id)}
              >
                <Icon size="16" />
                <span>
                  <b>{s.label}</b>
                  <small>{s.hint}</small>
                </span>
              </button>
            );
          })}
        </aside>

        <div className="flex flex-col gap-4">
          {section === 'profile' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Profile</h3>
              <div className="flex items-center gap-4 mb-5">
                <Avatar initials="MJ" size={56} />
                <Button variant="grad">Change avatar</Button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
                  <span>Full name</span>
                  <input
                    className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </label>
                <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
                  <span>Username</span>
                  <input
                    className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                    value={profile.username}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5 mb-4 [&_span]:text-[13px] [&_span]:text-ink-2">
                <span>Email</span>
                <input
                  className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </label>
              <label className="flex flex-col gap-1.5 mb-4 [&_span]:text-[13px] [&_span]:text-ink-2">
                <span>Bio</span>
                <textarea
                  className="w-full min-h-[120px] px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3 resize-y"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
              </label>
              <SectionSave
                onSave={() => {
                  Object.entries(profile).forEach(([k, v]) => save(`profile-${k}`, v));
                }}
              />
            </section>
          )}

          {section === 'appearance' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Appearance</h3>
              <div className="flex items-center justify-between gap-4 py-3">
                <div className="flex flex-col gap-0.5 text-sm">
                  <b>Theme</b>
                  <span>Choose how Signal looks for you</span>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
                  <button
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink${dark ? '' : ' bg-surface text-ink shadow-s font-medium'}`}
                    onClick={() => applyTheme('light')}
                  >
                    <Sun size="14" /> Light
                  </button>
                  <button
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink${dark ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
                    onClick={() => applyTheme('dark')}
                  >
                    <Moon size="14" /> Dark
                  </button>
                </div>
              </div>
              <ToggleRow
                label="Reduce motion"
                desc="Minimize animations and transitions"
                value={appearance.reduceMotion}
                onChange={(v) => setAppearance({ ...appearance, reduceMotion: v })}
              />
              <ToggleRow
                label="Compact density"
                desc="Tighter spacing across panels"
                value={appearance.compactDensity}
                onChange={(v) => setAppearance({ ...appearance, compactDensity: v })}
              />
              <SectionSave
                onSave={() => {
                  save('reduce-motion', appearance.reduceMotion);
                  save('compact-density', appearance.compactDensity);
                  save('theme', appearance.theme);
                }}
              />
            </section>
          )}

          {section === 'editor' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Editor</h3>
              <ToggleRow
                label="Auto-save drafts"
                desc="Persist your writing every few seconds"
                value={editor.autoSave}
                onChange={(v) => setEditor({ ...editor, autoSave: v })}
              />
              {editor.autoSave && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <div className="flex flex-col gap-0.5 text-sm">
                    <b>Auto-save interval</b>
                    <span>How often drafts are written to storage</span>
                  </div>
                  <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
                    {['1', '1.5', '5'].map((v) => (
                      <button
                        key={v}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink${editor.autoSaveInterval === v ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
                        onClick={() => setEditor({ ...editor, autoSaveInterval: v })}
                      >
                        {v}s
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <ToggleRow
                label="Slash command hint"
                desc="Show the “type / to insert” line above the editor"
                value={editor.slashHint}
                onChange={(v) => setEditor({ ...editor, slashHint: v })}
              />
              <ToggleRow
                label="Word counter"
                desc="Show live word and character count in the editor bar"
                value={editor.showWordCount}
                onChange={(v) => setEditor({ ...editor, showWordCount: v })}
              />
              <div className="flex items-center justify-between gap-4 py-3">
                <div className="flex flex-col gap-0.5 text-sm">
                  <b>Default callout</b>
                  <span>Used when inserting a callout without a style</span>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
                  {['info', 'warn', 'tip'].map((v) => (
                    <button
                      key={v}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink${editor.defaultCallout === v ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
                      onClick={() => setEditor({ ...editor, defaultCallout: v })}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <SectionSave
                onSave={() => {
                  Object.entries(editor).forEach(([k, v]) => save(EDITOR_KEYS[k], v));
                }}
              />
            </section>
          )}

          {section === 'topics' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Topics</h3>
              <div className="flex items-center justify-between gap-4 py-3">
                <div className="flex flex-col gap-0.5 text-sm">
                  <b>Default topic view</b>
                  <span>Which list the Topics page opens with</span>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
                  {['All', 'Newly added', 'Famous'].map((v) => (
                    <button
                      key={v}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink${topics.defaultFilter === v ? ' bg-surface text-ink shadow-s font-medium' : ''}`}
                      onClick={() => setTopics({ ...topics, defaultFilter: v })}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <ToggleRow
                label="Notify about new topics"
                desc="Alert me when a topic is newly added"
                value={topics.notifyNew}
                onChange={(v) => setTopics({ ...topics, notifyNew: v })}
              />
              <ToggleRow
                label="Show follower counts"
                desc="Display follower numbers on topic rows"
                value={topics.showCounts}
                onChange={(v) => setTopics({ ...topics, showCounts: v })}
              />
              <SectionSave
                onSave={() => {
                  Object.entries(topics).forEach(([k, v]) => save(`topics-${k}`, v));
                }}
              />
            </section>
          )}

          {section === 'notifications' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Notifications</h3>
              <ToggleRow
                label="Product updates"
                desc="New features and improvements"
                value={notifications.product}
                onChange={(v) => setNotifications({ ...notifications, product: v })}
              />
              <ToggleRow
                label="Weekly digest"
                desc="A summary of what you missed"
                value={notifications.digest}
                onChange={(v) => setNotifications({ ...notifications, digest: v })}
              />
              <ToggleRow
                label="Comments on your posts"
                desc="When someone replies to your writing"
                value={notifications.comments}
                onChange={(v) => setNotifications({ ...notifications, comments: v })}
              />
              <ToggleRow
                label="Mentions"
                desc="When someone mentions you"
                value={notifications.mentions}
                onChange={(v) => setNotifications({ ...notifications, mentions: v })}
              />
              <ToggleRow
                label="New followers"
                desc="When someone follows your profile"
                value={notifications.followers}
                onChange={(v) => setNotifications({ ...notifications, followers: v })}
              />
              <SectionSave
                onSave={() => {
                  Object.entries(notifications).forEach(([k, v]) => save(`notif-${k}`, v));
                }}
              />
            </section>
          )}

          {section === 'privacy' && (
            <section className="bg-surface border border-border rounded-l p-5">
              <h3 className="text-[15px] font-semibold mb-4">Privacy</h3>
              <ToggleRow
                label="Public profile"
                desc="Anyone can view your profile and posts"
                value={privacy.publicProfile}
                onChange={(v) => setPrivacy({ ...privacy, publicProfile: v })}
              />
              <ToggleRow
                label="Show reading activity"
                desc="Display what you are reading to followers"
                value={privacy.readingActivity}
                onChange={(v) => setPrivacy({ ...privacy, readingActivity: v })}
              />
              <ToggleRow
                label="Share usage analytics"
                desc="Help us improve Signal with anonymous data"
                value={privacy.shareAnalytics}
                onChange={(v) => setPrivacy({ ...privacy, shareAnalytics: v })}
              />
              <SectionSave
                onSave={() => {
                  Object.entries(privacy).forEach(([k, v]) => save(`privacy-${k}`, v));
                }}
              />
            </section>
          )}

          {section === 'account' && (
            <>
              <section className="bg-surface border border-border rounded-l p-5">
                <h3 className="text-[15px] font-semibold mb-4">Change password</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
                    <span>Current password</span>
                    <input
                      className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                      type="password"
                      value={password.current}
                      onChange={(e) => setPassword({ ...password, current: e.target.value })}
                    />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
                    <span>New password</span>
                    <input
                      className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                      type="password"
                      value={password.next}
                      onChange={(e) => setPassword({ ...password, next: e.target.value })}
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 [&_span]:text-[13px] [&_span]:text-ink-2">
                    <span>Confirm new password</span>
                    <input
                      className="w-full px-3 py-2 rounded-s border border-border bg-surface text-sm text-ink outline-none transition-colors duration-150 focus:border-blue-600 placeholder:text-ink-3"
                      type="password"
                      value={password.confirm}
                      onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                    />
                  </label>
                </div>
                <SectionSave
                  onSave={() => {
                    setPassword({ current: '', next: '', confirm: '' });
                  }}
                />
              </section>

              <section className="bg-surface border border-border rounded-l p-5">
                <h3 className="text-[15px] font-semibold mb-4">Two-factor authentication</h3>
                <ToggleRow
                  label="Require a one-time code at sign-in"
                  desc="Add a second factor using an authenticator app"
                  value={read('twofa', false)}
                  onChange={(v) => save('twofa', v)}
                />
              </section>

              <section className="bg-surface border border-danger/40 rounded-l p-5">
                <h3 className="text-[15px] font-semibold mb-4">Danger zone</h3>
                <div className="flex items-center justify-between gap-4 py-3">
                  <div className="flex flex-col gap-0.5 text-sm">
                    <b>Delete account</b>
                    <span>Permanently remove your profile, drafts and published posts</span>
                  </div>
                  <button
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-s bg-danger-bg text-danger text-sm font-semibold transition-colors duration-150 hover:bg-danger hover:text-white shrink-0"
                    onClick={() => {
                      if (window.confirm('Delete your Signal account? This cannot be undone.')) {
                        localStorage.clear();
                        window.location.href = '/';
                      }
                    }}
                  >
                    <Trash2 size="14" /> Delete account
                  </button>
                </div>
              </section>

              <section className="bg-surface border border-border rounded-l p-5">
                <h3 className="text-[15px] font-semibold mb-4">Session</h3>
                <div className="flex items-center justify-between gap-4 py-3">
                  <div className="flex flex-col gap-0.5 text-sm">
                    <b>Signed in as {profile.email}</b>
                    <span>You can sign out from this device at any time</span>
                  </div>
                  <Button onClick={() => window.confirm('Sign out of Signal?') && (window.location.href = '/')}>
                    Sign out
                  </Button>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}