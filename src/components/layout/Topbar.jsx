import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { IconButton } from '../ui/Button';
import { userProfile } from '../../userSettings';
import { BellIcon, ChevronLeftIcon, MoonIcon, SearchIcon, SunIcon } from '../ui/Icons';

export function PageTabs({ tabs, active, onNavigate }) {
  return (
    <div className="hidden md:flex gap-1 bg-surface border border-border p-1 rounded-xl overflow-x-auto">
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

export function SearchBox({ placeholder = 'Search Signal...', shortcut = '⌘K', value, onChange, onSearch, onKeyDown, fluid = false, className = '' }) {
  return (
    <div className={`flex items-center gap-[9px] px-[13px] py-[9px] rounded-[11px] bg-surface border border-border text-ink-3 text-[13px] transition-all ease-out duration-[220ms] hover:border-ink-3 focus-within:border-blue-600/40 [&>svg]:shrink-0 [&>svg]:opacity-70 [&>svg]:transition-[opacity,color] duration-200 focus-within:[&>svg]:text-blue-600 focus-within:[&>svg]:opacity-100 [&>input]:bg-transparent [&>input]:border-none [&>input]:text-ink [&>input]:text-[13px] [&>input]:w-full [&>input]:placeholder:text-ink-3 ${fluid ? ' w-full max-w-none hover:w-full focus-within:w-full' : ' w-[280px] max-w-full hover:w-[320px] focus-within:w-[320px]'} ${className}`}>
      <SearchIcon width="15" height="15" />
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        onKeyDown={(e) => {
          if (onKeyDown) onKeyDown(e);
          if (onSearch && e.key === 'Enter') onSearch(value || '');
        }}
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

export default function Topbar({ tabs, page, onNavigate, dark, onToggleDark, onMenuToggle }) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setSearchValue('');
    setSearchOpen(false);
  }, [pathname]);

  const runSearch = (term) => {
    const t = (term || '').trim();
    if (t) navigate(`/search?q=${encodeURIComponent(t)}`);
  };

  return (
    <header className="sticky top-0 z-30">
      {searchOpen ? (
        <div className="h-[72px] flex items-center gap-2 px-4 md:px-7 bg-bg/80 backdrop-blur-[14px] backdrop-saturate-150 border-b border-border-soft animate-[fadeIn_.2s_ease]">
          <button
            className="w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink active:scale-95 active:duration-75"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <ChevronLeftIcon width="19" height="19" />
          </button>
          <SearchBox
            fluid
            placeholder="Search topics, solutions, authors…"
            shortcut={null}
            value={searchValue}
            onChange={setSearchValue}
            onSearch={runSearch}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.stopPropagation();
                setSearchOpen(false);
              }
            }}
          />
        </div>
      ) : (
        <div className="h-[72px] flex items-center gap-[14px] md:gap-[18px] px-4 md:px-7 bg-bg/80 backdrop-blur-[14px] backdrop-saturate-150 border-b border-border-soft">
          <button
            className="md:hidden w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink active:scale-95 active:duration-75"
            onClick={onMenuToggle}
            aria-label="Open menu"
          >
            <Menu width="19" height="19" />
          </button>
          <PageTabs tabs={tabs} active={page} onNavigate={onNavigate} />
          <div className="flex-1" />
          <div className="hidden md:block">
            <SearchBox value={searchValue} onChange={setSearchValue} onSearch={runSearch} />
          </div>
          <button
            className="md:hidden w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink active:scale-95 active:duration-75"
            onClick={() => setSearchOpen(true)}
            aria-label="Open search"
          >
            <SearchIcon width="19" height="19" />
          </button>
          <IconButton label="Toggle dark mode" onClick={onToggleDark}>
            {dark ? <SunIcon width="18" height="18" /> : <MoonIcon width="18" height="18" />}
          </IconButton>
          <NotificationBell />
          <Avatar name={userProfile().name} style={{ cursor: 'pointer' }} onClick={() => onNavigate('profile')} />
        </div>
      )}
    </header>
  );
}
