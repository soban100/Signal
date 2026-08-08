import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import { IconButton } from '../ui/Button';
import { userProfile } from '../../userSettings';
import { BellIcon, MoonIcon, SearchIcon, SunIcon } from '../ui/Icons';

export function PageTabs({ tabs, active, onNavigate }) {
  return (
    <div className="flex gap-1 bg-surface border border-border p-1 rounded-xl overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`px-3.5 py-1.5 text-[12.5px] font-semibold rounded-lg whitespace-nowrap${active === t.id ? ' bg-ink text-surface' : ' text-ink-3'}`}
          onClick={() => onNavigate(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ placeholder = 'Search Signal...', shortcut = '⌘K', value, onChange, onSearch }) {
  return (
    <div className="flex items-center gap-[9px] w-[280px] px-[13px] py-[9px] rounded-[11px] bg-surface border border-border text-ink-3 text-[13px] transition-all ease-out duration-[220ms] hover:border-ink-3 hover:w-[320px] focus-within:border-blue-600/40 focus-within:w-[320px] max-md:hidden [&>svg]:shrink-0 [&>svg]:opacity-70 [&>svg]:transition-[opacity,color] duration-200 focus-within:[&>svg]:text-blue-600 focus-within:[&>svg]:opacity-100 [&>input]:bg-transparent [&>input]:border-none [&>input]:text-ink [&>input]:text-[13px] [&>input]:w-full [&>input]:placeholder:text-ink-3">
      <SearchIcon width="15" height="15" />
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        onKeyDown={onSearch ? (e) => { if (e.key === 'Enter') onSearch(value || ''); } : undefined}
      />
      {shortcut && <span className="font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-border-soft text-ink-3 shrink-0">{shortcut}</span>}
    </div>
  );
}

export function NotificationBell({ hasDot = true, onClick }) {
  return (
    <IconButton label="Notifications" onClick={onClick}>
      <BellIcon />
      {hasDot && <span className="absolute top-1.5 right-2 w-[7px] h-[7px] rounded-full bg-danger border-[1.5px] border-bg" />}
    </IconButton>
  );
}

export default function Topbar({ tabs, page, onNavigate, dark, onToggleDark }) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    setSearchValue('');
  }, [pathname]);

  const runSearch = (term) => {
    const t = (term || '').trim();
    if (t) navigate(`/search?q=${encodeURIComponent(t)}`);
  };

  return (
    <div className="sticky top-0 z-30 h-[72px] flex items-center gap-[18px] px-7 bg-bg/80 backdrop-blur-[14px] backdrop-saturate-150 border-b border-border-soft">
      <PageTabs tabs={tabs} active={page} onNavigate={onNavigate} />
      <div className="flex-1" />
      <SearchBox value={searchValue} onChange={setSearchValue} onSearch={runSearch} />
      <IconButton label="Toggle dark mode" onClick={onToggleDark}>
        {dark ? <SunIcon width="18" height="18" /> : <MoonIcon width="18" height="18" />}
      </IconButton>
      <NotificationBell />
      <Avatar name={userProfile().name} style={{ cursor: 'pointer' }} onClick={() => onNavigate('profile')} />
    </div>
  );
}
