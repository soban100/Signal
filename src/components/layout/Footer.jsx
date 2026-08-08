import { Link } from 'react-router-dom';
import { footerColumns, socialLinks } from '../../data';
import Logo from '../ui/Logo';
import { GitHubIcon, LinkedInIcon, TwitterIcon, YouTubeIcon } from '../ui/Icons';
import { Globe } from 'lucide-react';

const baseRoutes = {
  Explore: '/explore',
  'Learning Paths': '/paths',
  Community: '/community',
  Topics: '/topics',
  'Write an article': '/write',
  'Writer Studio': '/studio',
  Guidelines: '/guidelines',
  Analytics: '/analytics',
  About: '/about',
  Careers: '/careers',
  Press: '/press',
  Contact: '/contact',
};

const brandIcons = {
  x: TwitterIcon,
  twitter: TwitterIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
};

export default function Footer({ tagline, brand = 'Signal', copyright, rightText, socials, privacyUrl, termsUrl, securityUrl }) {
  const items = socials?.length ? socials : socialLinks;
  const linkRoutes = {
    ...baseRoutes,
    Privacy: privacyUrl || '/privacy',
    Terms: termsUrl || '/terms',
    Security: securityUrl || '/security',
  };
  return (
    <footer>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,1fr)] gap-6">
        <div>
          <div className="flex items-center gap-2.5 font-display font-bold text-[17px] mb-3">
            <Logo size={28} /> {brand}
          </div>
          {tagline && <p className="font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-border-soft text-ink-2 font-medium">{tagline}</p>}
          <div className="flex gap-2 mt-4">
            {items.map((s) => {
              const Icon = brandIcons[s.label?.toLowerCase().split(' ')[0]] || Globe;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="w-[32px] h-[32px] rounded-[9px] border border-border-soft bg-surface text-ink-3 flex items-center justify-center transition-all ease-out duration-[150ms] hover:text-ink hover:border-ink-3 hover:-translate-y-0.5"
                >
                  <Icon width="14" height="14" />
                </a>
              );
            })}
          </div>
        </div>
        {footerColumns.map((col) => (
          <div className="[&_h6]:text-xs [&_h6]:font-semibold [&_h6]:mb-3.5 [&_h6]:text-ink-3 [&_h6]:uppercase [&_h6]:tracking-[.06em] [&_a]:block [&_a]:text-[13px] [&_a]:text-ink-2 [&_a]:mb-2.5" key={col.title}>
            <h6>{col.title}</h6>
            {col.links.map((link) =>
              linkRoutes[link] ? (
                <Link key={link} to={linkRoutes[link]}>
                  {link}
                </Link>
              ) : (
                <a key={link} href="#">
                  {link}
                </a>
              )
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-10 pt-[22px] border-t border-border-soft text-xs text-ink-3">
        <span>{copyright || '© 2026 Signal Labs, Inc.'}</span>
        <span>{rightText || 'Made for people who build things.'}</span>
      </div>
    </footer>
  );
}
