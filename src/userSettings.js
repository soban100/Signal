const KEY = (k) => `signal-set-${k}`;

export const readSetting = (key, fallback) => {
  try {
    const raw = localStorage.getItem(KEY(key));
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export const userProfile = () => ({
  name: readSetting('profile-name', 'Maya Jensen'),
  username: readSetting('profile-username', '@maya'),
  email: readSetting('profile-email', 'maya@signal.dev'),
  bio: readSetting('profile-bio', 'Building calm software. Writing about systems and craft.'),
  reduceMotion: readSetting('reduce-motion', false),
  compactDensity: readSetting('compact-density', false),
  autoSave: readSetting('autosave', true),
  autoSaveInterval: readSetting('autosave-interval', '1.5'),
  showWordCount: readSetting('show-word-count', true),
  topicsShowCounts: readSetting('topics-show-counts', true),
  privacyPublic: readSetting('privacy-public', true),
});

export const applyGlobalSettings = () => {
  const u = userProfile();
  document.documentElement.classList.toggle('reduce-motion', !!u.reduceMotion);
  document.documentElement.classList.toggle('compact-density', !!u.compactDensity);
};
