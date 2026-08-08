import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { CalendarCheck, ChevronDown, FileText, FolderOpen, GraduationCap, Home, Layers, LayoutDashboard, LogOut, Megaphone, MessageSquare, Moon, PanelTop, PenLine, Route, ScrollText, ShieldCheck, Sun, Users } from 'lucide-react';
import { AdminIcon } from '../../components/ui/Icons';
import { useTheme } from '../../theme';

const FLAT_NAV = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard, hint: 'Site at a glance' },
  { to: '/admin/community', label: 'Community', icon: MessageSquare, hint: 'Moderate questions' },
  { to: '/admin/hero', label: 'Hero Section', icon: PanelTop, hint: 'Landing headline' },
  { to: '/admin/home', label: 'Home Content', icon: Home, hint: 'Footer text' },
  { to: '/admin/users', label: 'User Management', icon: Users, hint: 'Roles and moderation' },
];

const NAV_GROUPS = [
  {
    label: 'Writing Management',
    icon: PenLine,
    items: [
      { to: '/admin/blogs', label: 'Blog Management', icon: FileText, hint: 'Platform & user posts' },
      { to: '/admin/articles', label: 'Article Management', icon: FolderOpen, hint: 'Collections & articles' },
    ],
  },
  {
    label: 'Learning Management',
    icon: GraduationCap,
    items: [
      { to: '/admin/paths', label: 'Learning Paths', icon: Route, hint: 'Paths and modules' },
      { to: '/admin/topics', label: 'Topic Management', icon: Layers, hint: 'Moderate topics' },
      { to: '/admin/potd', label: 'Problem of the Day', icon: CalendarCheck, hint: 'Daily curated challenge' },
    ],
  },
  {
    label: 'Legal',
    icon: ShieldCheck,
    items: [
      { to: '/admin/policy/privacy', label: 'Privacy Policy', icon: ScrollText, hint: 'Privacy page content' },
      { to: '/admin/policy/terms', label: 'Terms of Service', icon: ScrollText, hint: 'Terms page content' },
      { to: '/admin/policy/security', label: 'Security', icon: ShieldCheck, hint: 'Security page content' },
    ],
  },
];

const navClass = ({ isActive }) =>
  `flex items-center gap-3 w-full px-3 py-2.5 rounded-s text-left text-[13px] text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink [&_span]:flex [&_span]:flex-col [&_span]:gap-0.5 [&_b]:text-[13px] [&_small]:text-[11px] [&_small]:text-ink-3 [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-200 [&>svg]:ease-out hover:[&>svg]:scale-110 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-[22px] before:rounded-full before:bg-blue-600 before:transition-transform before:duration-200 before:ease-out before:origin-center${
    isActive ? ' bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700 font-semibold before:scale-y-100' : ' before:scale-y-0 hover:before:scale-y-50'
  }`;

function NavItem({ item }) {
  const Icon = item.icon;
  return (
    <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
      <Icon size="16" />
      <span>
        <b>{item.label}</b>
        <small>{item.hint}</small>
      </span>
    </NavLink>
  );
}

function NavGroup({ group }) {
  const location = useLocation();
  const [open, setOpen] = useState(() => group.items.some((i) => i.to === location.pathname));
  const prevPath = useRef(location.pathname);
  const isOnChild = group.items.some((i) => i.to === location.pathname);

  useEffect(() => {
    const wasOnChild = group.items.some((i) => i.to === prevPath.current);
    prevPath.current = location.pathname;
    if (isOnChild && !wasOnChild) setOpen(true);
  }, [location.pathname, isOnChild]);

  const expanded = open;
  const Icon = group.icon;

  return (
    <div className="flex flex-col">
      <button
        className="group flex items-center gap-3 w-full px-3 py-2.5 rounded-s text-left text-[13px] font-medium text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-200 [&>svg]:ease-out hover:[&>svg]:scale-110"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={expanded}
      >
        <Icon size="16" className="text-ink-3" />
        {group.label}
        <ChevronDown
          size="14"
          className={`ml-auto transition-transform duration-200 ease-out group-hover:scale-110${expanded ? ' rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] ease-out duration-200${
          expanded ? ' grid-rows-[1fr]' : ' grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden min-h-0">
          <div className="flex flex-col gap-0.5 pt-0.5">
            {group.items.map((item) => (
              <NavItem key={item.to} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const { dark, toggleDark } = useTheme();
  return (
    <button
      onClick={toggleDark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-[36px] h-[36px] shrink-0 rounded-s bg-surface border border-border flex items-center justify-center text-ink-2 relative overflow-hidden transition-[transform,border-color,color] duration-200 ease-out hover:text-blue-700 hover:border-blue-600 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40"
    >
      <Sun
        size="16"
        className={`absolute transition-transform duration-[450ms] ease-[cubic-bezier(.34,1.56,.64,1)]${dark ? ' translate-y-[-26px] rotate-90 opacity-0' : ' translate-y-0 rotate-0 opacity-100'}`}
      />
      <Moon
        size="16"
        className={`absolute transition-transform duration-[450ms] ease-[cubic-bezier(.34,1.56,.64,1)]${dark ? ' translate-y-0 rotate-0 opacity-100' : ' translate-y-[26px] -rotate-90 opacity-0'}`}
      />
    </button>
  );
}

export default function AdminLayout() {
  const { dark, toggleDark } = useTheme();
  return (
    <div className="min-h-screen flex bg-bg">
      <aside className="hidden md:flex w-[250px] shrink-0 flex-col bg-surface border-r border-border-soft sticky top-0 h-screen">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border-soft">
          <AdminIcon width="18" height="18" className="text-blue-600" />
          <div className="flex flex-col">
            <span className="font-display font-bold text-[15px] leading-tight">Signal Admin</span>
            <span className="text-[10.5px] font-mono text-ink-3">CONTROL PANEL</span>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-0.5 px-3 py-4">
          {FLAT_NAV.slice(0, 1).map((s) => (
            <NavItem key={s.to} item={s} />
          ))}
          {NAV_GROUPS.map((g) => (
            <NavGroup key={g.label} group={g} />
          ))}
          {FLAT_NAV.slice(1).map((s) => (
            <NavItem key={s.to} item={s} />
          ))}
        </nav>
        <div className="px-3 pb-3 pt-3 border-t border-border-soft flex flex-col gap-0.5">
          <NavItem item={{ to: '/admin/settings', label: 'Settings', icon: Megaphone, hint: 'Site-wide configuration' }} />
          <a
            href="/"
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-s text-left text-[13px] text-ink-2 transition-colors duration-150 hover:bg-danger-bg hover:text-danger"
          >
            <LogOut size="16" /> Log out
          </a>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="md:hidden bg-surface border-b border-border-soft px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AdminIcon width="18" height="18" className="text-blue-600" />
            <span className="font-display font-bold text-[15px]">Signal Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="/" className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-2 hover:text-danger transition-colors duration-150">
              <LogOut size="13" /> Log out
            </a>
          </div>
        </div>
        <div className="md:hidden flex gap-1.5 px-5 pt-4 overflow-x-auto">
          {[...FLAT_NAV, ...NAV_GROUPS.flatMap((g) => g.items)].map((s) => (
            <NavLink
              key={s.to}
              to={s.to}
              end={s.end}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-s text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150${
                  isActive ? ' bg-blue-600 text-white' : ' bg-border-soft text-ink-2'
                }`
              }
            >
              {s.label}
            </NavLink>
          ))}
        </div>

        <div className="p-4 md:p-6 lg:p-8">
          <div className="flex justify-end mb-5 gap-2">
            <ThemeToggle />
            <a
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-s bg-surface border border-border text-[12.5px] font-semibold text-ink-2 transition-[transform,border-color,color] duration-200 ease-out hover:border-blue-600 hover:text-blue-700 hover:-translate-y-px active:translate-y-px active:scale-[.97]"
            >
              Visit site <span aria-hidden>→</span>
            </a>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
