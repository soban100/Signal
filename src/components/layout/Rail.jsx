import { useEffect, useRef, useState } from 'react';
import { railSections } from '../../data';
import { userProfile } from '../../userSettings';
import { ChevronDownIcon, ChevronLeftIcon, FileIcon } from '../ui/Icons';
import Avatar from '../ui/Avatar';
import Logo from '../ui/Logo';
import {
  BookmarkIcon,
  ChartIcon,
  GearIcon,
  HistoryIcon,
  HomeIcon,
  ListIcon,
  SearchIcon,
  UsersIcon,
  WriteIcon,
} from '../ui/Icons';

const iconMap = {
  home: HomeIcon,
  explore: SearchIcon,
  paths: FileIcon,
  topics: ListIcon,
  community: UsersIcon,
  bookmarks: BookmarkIcon,
  collections: FileIcon,
  history: HistoryIcon,
  write: WriteIcon,
  studio: ChartIcon,
  settings: GearIcon,
  library: BookmarkIcon,
  create: WriteIcon,
};

export function RailSectionHeader({ label, icon, expanded, onToggle, open }) {
  const Icon = iconMap[icon] || FileIcon;
  return (
    <button
      className={`group flex items-center w-full text-sm font-medium text-ink-2 px-2.5 pt-4 pb-1.5 whitespace-nowrap transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 rounded-s${
        open ? '' : ' hidden'
      }`}
      onClick={onToggle}
    >
      <Icon className="w-[19px] h-[19px] shrink-0 mr-3.5 text-ink-3" />
      {label}
      <ChevronDownIcon
        width="11"
        height="11"
        className={`ml-1 transition-transform duration-200 ease-out group-hover:scale-110${
          expanded ? ' rotate-180' : ''
        }`}
      />
    </button>
  );
}

export function RailItem({ item, active, onClick, open }) {
  const Icon = iconMap[item.icon] || FileIcon;
  return (
    <a
      className={`flex items-center gap-3.5 p-2.5 rounded-[11px] text-ink-2 text-sm font-medium whitespace-nowrap relative transition-colors duration-150 hover:bg-border-soft hover:text-ink [&>svg]:w-[19px] [&>svg]:h-[19px] [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-200 [&>svg]:ease-out hover:[&>svg]:scale-110 before:content-[''] before:absolute before:left-[-12px] before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-[22px] before:rounded-full before:bg-blue-600 before:transition-transform before:duration-200 before:ease-out before:origin-center${
        active ? ' bg-blue-50 text-blue-700 before:scale-y-100' : ' before:scale-y-0 hover:before:scale-y-50'
      }${open ? '' : ' justify-center px-0'}`}
      href="#"
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick(item.page || item.id);
      }}
    >
      <Icon />
      <span className={`transition-opacity duration-200${open ? ' opacity-100 duration-300 delay-75' : ' opacity-0 hidden'}`}>
        {item.label}
      </span>
      {item.count && (
        <span className={`ml-auto font-mono text-[10.5px] text-ink-3 transition-opacity duration-200${open ? ' opacity-100' : ' opacity-0 hidden'}`}>
          {item.count}
        </span>
      )}
    </a>
  );
}

export default function Rail({ page, onNavigate, onToggle, open = true }) {
  const [collapsed, setCollapsed] = useState(() => new Set());
  const prevPage = useRef(page);

  useEffect(() => {
    const prev = prevPage.current;
    prevPage.current = page;
    if (prev === page) return;
    railSections.forEach((section, si) => {
      const enters = section.items?.some((item) => page === (item.page || item.id));
      const wasInside = section.items?.some((item) => prev === (item.page || item.id));
      if (enters && !wasInside) {
        setCollapsed((s) => {
          if (!s.has(si)) return s;
          const next = new Set(s);
          next.delete(si);
          return next;
        });
      }
    });
  }, [page]);

  const toggleSection = (si) =>
    setCollapsed((s) => {
      const next = new Set(s);
      if (next.has(si)) next.delete(si);
      else next.add(si);
      return next;
    });

  return (
    <aside className="sticky top-0 h-screen border-r border-border-soft bg-surface flex flex-col overflow-hidden z-40 max-md:hidden">
      <div className={`flex items-center h-[72px] shrink-0 transition-[padding,gap] duration-300 ease-in-out${open ? ' gap-2.5 px-[18px]' : ' gap-2 justify-center px-0'}`}>
        <Logo size={open ? 34 : 24} />
        <span className={`font-display font-bold text-[18px] whitespace-nowrap transition-opacity duration-200${open ? ' opacity-100 duration-300 delay-75' : ' opacity-0 hidden'}`}>
          Signal
        </span>
        <button
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-ink-3 shrink-0 transition-colors duration-150 hover:bg-border-soft hover:text-ink${open ? ' ml-auto' : ''}`}
          aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
          onClick={onToggle}
        >
          {open ? (
            <ChevronLeftIcon width="16" height="16" />
          ) : (
            <span aria-hidden="true" className="text-[16px] font-bold leading-none select-none translate-x-[1px]">&gt;</span>
          )}
        </button>
      </div>
      <nav className="flex-1 px-3 py-1.5 flex flex-col gap-0.5 overflow-y-auto">
        {railSections.map((section, si) => {
          if (!section.label) {
            return (
              <div key={si} className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <RailItem
                    key={item.id}
                    item={item}
                    active={page === (item.page || item.id)}
                    onClick={onNavigate}
                    open={open}
                  />
                ))}
              </div>
            );
          }
          const expanded = !collapsed.has(si);
          return (
            <div key={si} className="flex flex-col">
              <RailSectionHeader
                label={section.label}
                icon={section.icon}
                expanded={expanded}
                open={open}
                onToggle={() => toggleSection(si)}
              />
              <div
                className={`grid transition-[grid-template-rows] ease-out duration-200${
                  expanded ? ' grid-rows-[1fr]' : ' grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className={`flex flex-col gap-0.5 pb-1.5${open ? '' : ' hidden'}`}>
                    {section.items.map((item) => (
                      <RailItem
                        key={item.id}
                        item={item}
                        active={page === (item.page || item.id)}
                        onClick={onNavigate}
                        open={open}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border-soft">
        <RailItem item={{ id: 'settings', label: 'Settings', icon: 'settings' }} onClick={onNavigate} open={open} />
        <button
          className="flex items-center gap-3 p-2 rounded-[11px] w-full transition-colors duration-150 hover:bg-border-soft group"
          onClick={() => onNavigate('profile')}
        >
          <Avatar name={userProfile().name} className="transition-transform duration-200 ease-out group-hover:scale-105" />
          <div className={`overflow-hidden text-left transition-opacity duration-200${open ? ' opacity-100 duration-300 delay-75' : ' opacity-0'}`}>
            <div className="text-[13px] font-semibold whitespace-nowrap">{userProfile().name}</div>
            <div className="text-[11.5px] text-ink-3 whitespace-nowrap">View profile →</div>
          </div>
        </button>
      </div>
    </aside>
  );
}
