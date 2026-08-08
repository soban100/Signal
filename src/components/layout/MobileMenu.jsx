import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { railSections } from '../../data';
import { userProfile } from '../../userSettings';
import { registerOverlay } from '../../overlays';
import { RailItem, RailSectionHeader } from './Rail';
import Avatar from '../ui/Avatar';
import Logo from '../ui/Logo';

export default function MobileMenu({ open, onClose, page, onNavigate }) {
  const [collapsed, setCollapsed] = useState(() => new Set());

  useEffect(() => {
    if (!open) return;
    const unregister = registerOverlay(onClose);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      unregister();
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    setCollapsed(new Set());
  }, [open]);

  const toggleSection = (si) =>
    setCollapsed((s) => {
      const next = new Set(s);
      if (next.has(si)) next.delete(si);
      else next.add(si);
      return next;
    });

  const go = (name) => {
    onClose();
    onNavigate(name);
  };

  return (
    <div className={`fixed inset-0 z-50 md:hidden${open ? '' : ' pointer-events-none'}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300${
          open ? ' opacity-100' : ' opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute left-0 top-0 h-full w-[300px] max-w-[85vw] bg-surface border-r border-border-soft shadow-l flex flex-col transition-transform duration-300 ease-out${
          open ? ' translate-x-0' : ' -translate-x-full'
        }`}
      >
        <div className="flex items-center gap-2.5 px-[18px] py-5 border-b border-border-soft shrink-0">
          <Logo />
          <span className="font-display font-bold text-[18px]">Signal</span>
          <button
            className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-3 ml-auto transition-colors duration-150 hover:bg-border-soft hover:text-ink"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X width="17" height="17" />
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
                      onClick={go}
                      open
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
                  open
                  onToggle={() => toggleSection(si)}
                />
                <div
                  className={`grid transition-[grid-template-rows] ease-out duration-200${
                    expanded ? ' grid-rows-[1fr]' : ' grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <div className="flex flex-col gap-0.5 pb-1.5">
                      {section.items.map((item) => (
                        <RailItem
                          key={item.id}
                          item={item}
                          active={page === (item.page || item.id)}
                          onClick={go}
                          open
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border-soft shrink-0">
          <RailItem item={{ id: 'settings', label: 'Settings', icon: 'settings' }} onClick={go} open />
          <button
            className="flex items-center gap-3 p-2 rounded-[11px] w-full transition-colors duration-150 hover:bg-border-soft group"
            onClick={() => go('profile')}
          >
            <Avatar name={userProfile().name} size={34} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold truncate">{userProfile().name}</span>
              <span className="block text-[11px] text-ink-3 truncate">View profile →</span>
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
