import { useEffect, useState } from 'react';
import { MegaphoneIcon } from '../ui/Icons';

export default function AnnouncementBanner() {
  const [site, setSite] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('signal-admin-site')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const sync = () => {
      try {
        setSite(JSON.parse(localStorage.getItem('signal-admin-site')) || null);
      } catch {
        setSite(null);
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  if (!site || !site.showAnnouncement || !site.announcement.trim()) return null;

  return (
    <div className="flex items-center justify-center gap-2.5 px-6 py-2.5 bg-black text-white text-[13px] font-medium">
      <MegaphoneIcon width="14" height="14" className="text-cyan-300 shrink-0" />
      <span className="truncate">{site.announcement}</span>
    </div>
  );
}
